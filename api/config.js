// Public settings for the page. The Google client ID is public by design (not a secret).
export const config = { runtime: 'edge' };
export default function handler() {
  return new Response(JSON.stringify({ googleClientId: process.env.GOOGLE_CLIENT_ID || '' }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' },
  });
}
