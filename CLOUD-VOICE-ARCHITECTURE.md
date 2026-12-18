# VoiceShift AI — Cloud Voice Conversion Plan

## Product goal
A browser-based speech-to-speech voice conversion app. The phone only records, uploads, plays, and downloads audio. Model inference runs on remote cloud compute.

## Important current status
- GitHub Pages hosts only the static interface; it does not run AI inference.
- The existing `worker.js` is a proxy for ElevenLabs Voice Changer v2 and requires a provider API key and a configured target voice. It is not a free self-hosted model.
- No cloud inference service is deployed yet. Do not enter API keys in the browser or commit secrets to GitHub.

## Proposed low-cost prototype
- Frontend: existing GitHub Pages app.
- Inference prototype: a Hugging Face Gradio Space using a licensed, generic voice-conversion model.
- Optional gateway: a Cloudflare Worker to keep any private service token out of browser JavaScript.
- Output: audio file returned to the browser; temporary processing only, with no intentional audio archive.

## Free-tier constraints
Hugging Face ZeroGPU is quota-limited. Current documentation lists 5 minutes of daily GPU time for a free authenticated account and 2 minutes unauthenticated. Queue time and model startup can add delay. This is suitable for a limited prototype, not a promise of unlimited or instant processing.
Free personal accounts may host up to two ZeroGPU Spaces only when the account meets Hugging Face's eligibility requirements (including verified email and account age). Confirm current provider terms before creating or deploying anything.

Cloudflare Workers Free can act as a lightweight request proxy, but it cannot run a GPU voice-conversion model. Its free plan has request and CPU limits.

## Safety and privacy
- Use only a generic voice model that is licensed for this use, or a voice whose owner has explicitly authorized its use.
- Do not configure the app to imitate a real person or to mislead listeners about who is speaking.
- The interface should clearly mark exported audio as AI-modified.
- Ask for consent before uploading a recording. Do not retain uploaded audio longer than needed for conversion.
- Never expose provider tokens in frontend code, GitHub commits, or public logs.

## Build milestones
1. Keep the browser interface independent from the inference provider.
2. Deploy and test a small cloud inference prototype.
3. Connect the frontend to the inference endpoint through a server-side gateway.
4. Add progress, error handling, output playback, and download/share.
5. Measure real processing time and quota use before claiming that it is real-time.
