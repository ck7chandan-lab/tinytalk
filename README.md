# TinyTalk

Live: https://tinytalk-psi.vercel.app/

A small voice helper for parents. Tap the mic, ask a parenting question or ask for a bedtime story, and it answers out loud. No setup for the user: no sign-in, no API key.

- Speech to text: browser Web Speech API (Chrome / Edge)
- AI: Google Gemini, called from a Vercel Edge Function (`api/chat.js`), so the API key stays on the server
- Text to speech: browser speechSynthesis, spoken sentence by sentence while the answer streams in
- English and Hindi
- Simple per-IP rate limit to protect the free quota

## Latency work

The app logs, for every question, the time from recognised speech to the first text from the model, the first audio played, and the full answer. Two modes to compare:
- **Wait for full**: get the whole answer, then speak it.
- **Streaming**: stream the answer and speak each sentence as soon as it is complete.

## Deploy

Import this repo in Vercel and add one environment variable: `GEMINI_API_KEY` (free from aistudio.google.com). Optional: `GEMINI_MODEL` (default `gemini-3.5-flash-lite`).
