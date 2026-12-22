// TinyTalk server endpoint (Vercel Edge Function).
// Keeps the Gemini API key on the server: the browser never sees it.
export const config = { runtime: 'edge' };

const SYSTEM =
  "You are TinyTalk, a warm, practical helper for parents of young children. " +
  "Answer in 3 to 5 short spoken sentences, simple words, no lists or markdown, because your answer is read aloud. " +
  "For stories, keep them gentle and under one minute. " +
  "If the parent writes or speaks in Hindi, answer in simple Hindi. " +
  "If something sounds like a medical emergency, tell the parent to contact a doctor right away.";

// Best-effort rate limit per IP (per server instance): protects the free quota from abuse.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 8;
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });

export default async function handler(req) {
  if (req.method !== 'POST') return json({ error: 'Use POST' }, 405);

  const key = process.env.GEMINI_API_KEY;
  if (!key) return json({ error: 'Server is missing GEMINI_API_KEY' }, 500);

  const ip = (req.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  if (limited(ip)) return json({ error: 'Too many questions. Please wait a minute and try again.' }, 429);

  let body;
  try { body = await req.json(); } catch { return json({ error: 'Bad request' }, 400); }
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
      systemInstruction: { parts: [{ text: SYSTEM }] },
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
