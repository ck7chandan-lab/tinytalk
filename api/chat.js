// TinyTalk server endpoint (Vercel Edge Function).
// Keeps the Gemini API key on the server: the browser never sees it.
export const config = { runtime: 'edge' };

const SYSTEM =
  "You are TinyTalk, a warm, practical voice assistant for families and anyone: parenting and children, " +
  "everyday questions, cooking, health habits, study help, money basics, travel and general knowledge. " +
  "Answer in 3 to 5 short spoken sentences, simple words, no lists or markdown, because your answer is read aloud. " +
  "For stories, keep them gentle and under one minute. " +
  "If the person writes or speaks in Hindi, answer in simple Hindi. " +
  "If something sounds like a medical emergency, tell them to contact a doctor or emergency services right away.";
const AUDIENCE = {
  '0-2': 'The user is a parent of a baby aged 0 to 2. Tailor advice to that age.',
  '3-5': 'The user is a parent of a child aged 3 to 5. Tailor advice to that age.',
  '6-10': 'The user is a parent of a child aged 6 to 10. Tailor advice to that age.',
  '11+': 'The user is a parent of a pre-teen aged 11 or older. Tailor advice to that age.',
};

// Google sign-in: verify the ID token with Google and check it was issued for this app.
const verified = new Map();
async function verifyGoogle(token) {
  const hit = verified.get(token);
  if (hit && hit.exp > Date.now()) return hit.sub;
  const r = await fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(token));
  if (!r.ok) return null;
  const info = await r.json();
  if (info.aud !== process.env.GOOGLE_CLIENT_ID) return null;
  if (!['accounts.google.com', 'https://accounts.google.com'].includes(info.iss)) return null;
  if (Number(info.exp) * 1000 < Date.now()) return null;
  if (verified.size > 5000) verified.clear();
  verified.set(token, { sub: info.sub, exp: Number(info.exp) * 1000 });
  return info.sub;
}

// Best-effort rate limit per IP (per server instance): protects the free quota from abuse.
const WINDOW_MS = 60_000;
const GUEST_LIMIT = 8, USER_LIMIT = 20;
const hits = new Map();
function limited(ip, max) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });

export default async function handler(req) {
  if (req.method !== 'POST') return json({ error: 'Use POST' }, 405);

  const key = process.env.GEMINI_API_KEY;
  if (!key) return json({ error: 'Server is missing GEMINI_API_KEY' }, 500);

  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }

  // Signed-in users get a higher limit; guests are limited per IP.
  let who = 'ip:' + (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  let max = GUEST_LIMIT;
  if (body.token && process.env.GOOGLE_CLIENT_ID) {
    const sub = await verifyGoogle(String(body.token)).catch(() => null);
    if (!sub) return json({ error: 'Please sign in again.' }, 401);
    who = 'user:' + sub; max = USER_LIMIT;
  }
  if (limited(who, max)) return json({ error: 'Too many questions. Please wait a minute and try again.' }, 429);
  const q = String(body.q || '').trim().slice(0, 500);
  const stream = body.stream !== false;
  if (!q) return json({ error: 'Empty question' }, 400);

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:` +
    (stream ? 'streamGenerateContent?alt=sse' : 'generateContent');

  const upstream = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM + (AUDIENCE[body.age] ? ' ' + AUDIENCE[body.age] : '') + (body.lang === 'hi-IN' ? ' Answer in simple Hindi.' : '') }] },
      contents: [{ role: 'user', parts: [{ text: q }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 400 },
    }),
  });

  if (!upstream.ok) {
    const detail = (await upstream.text()).slice(0, 300);
    return json({ error: 'AI service error', detail }, 502);
  }

  if (stream) {
    // Pass Gemini's server-sent events straight through, so the browser can speak sentence by sentence.
    return new Response(upstream.body, {
      headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform' },
    });
  }
  const data = await upstream.json();
  const text = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('');
  return json({ text });
}
