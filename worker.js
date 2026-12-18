export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = "https://ahsv6682.github.io";
    const cors = {
      "Access-Control-Allow-Origin": origin === allowedOrigin ? origin : allowedOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    const url = new URL(request.url);
    if (url.pathname !== "/convert" || request.method !== "POST") {
      return Response.json({ error: "Use POST /convert." }, { status: 404, headers: cors });
    }
    if (!env.ELEVENLABS_API_KEY || !env.TARGET_VOICE_ID) {
      return Response.json({ error: "Worker setup incomplete: add ELEVENLABS_API_KEY and TARGET_VOICE_ID secrets." }, { status: 503, headers: cors });
    }
    try {
      const incoming = await request.formData();
      const audio = incoming.get("audio");
      if (!(audio instanceof File) || audio.size === 0) {
        return Response.json({ error: "No audio file was received." }, { status: 400, headers: cors });
      }
      if (audio.size > 20 * 1024 * 1024) {
        return Response.json({ error: "Audio file is too large (20 MB limit)." }, { status: 413, headers: cors });
      }
      if (audio.type && !audio.type.startsWith("audio/") && audio.type !== "application/octet-stream") {
        return Response.json({ error: "Please upload an audio file." }, { status: 415, headers: cors });
      }
      const payload = new FormData();
      payload.append("audio", audio, audio.name || "recording.audio");
      payload.append("model_id", "eleven_voice_changer_v2");
      const upstream = await fetch("https://api.elevenlabs.io/v1/voice-changer/" + encodeURIComponent(env.TARGET_VOICE_ID) + "?output_format=mp3_44100_128", {
        method: "POST",
        headers: { "xi-api-key": env.ELEVENLABS_API_KEY },
        body: payload
      });
      if (!upstream.ok) {
        const details = await upstream.text();
        return Response.json({ error: "Voice service error (" + upstream.status + "): " + details.slice(0, 500) }, { status: 502, headers: cors });
      }
      const headers = new Headers(cors);
      headers.set("Content-Type", "audio/mpeg");
      headers.set("Cache-Control", "no-store");
      headers.set("Content-Disposition", 'inline; filename="voiceshift-converted.mp3"');
      return new Response(upstream.body, { status: 200, headers });
    } catch (error) {
      return Response.json({ error: "Worker error: " + String(error).slice(0, 300) }, { status: 500, headers: cors });
    }
  }
};