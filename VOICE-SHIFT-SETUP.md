# VoiceShift AI — Speech-to-Speech setup

The GitHub Pages interface is static. The actual conversion runs through this Cloudflare Worker so the ElevenLabs API key is never exposed in browser code or GitHub.

## Required setup (account owner / parent or guardian if required by provider terms)

1. Create a Cloudflare Worker and paste the contents of `worker.js`.
2. In Worker Settings → Variables and Secrets, add:
   - Secret `ELEVENLABS_API_KEY`: the provider API key.
   - Secret `TARGET_VOICE_ID`: the ID of a generic, licensed feminine synthetic voice from your provider voice library.
3. Deploy the Worker. Copy its public `https://…workers.dev` URL.
4. Open the VoiceShift page, paste the Worker URL into “رابط خدمة التحويل”, record/upload audio, tick the explicit external-processing consent box, then press convert.

## Important
- Never paste API keys into GitHub, HTML, chat, or browser storage.
- Use only a generic voice you have permission to use. Do not impersonate a real person or mislead listeners; disclose that the audio is AI-modified when sharing.
- Audio is sent to the voice provider only after the user checks the consent box and presses Convert. The Worker does not intentionally store the audio.
- Provider billing, account eligibility, data handling, and age requirements are controlled by the provider. Have a parent/guardian review and manage any account or paid use where required.
- Voice Changer v2 accepts speech-to-speech audio; quality varies and cannot be guaranteed to sound indistinguishable from a human voice.
