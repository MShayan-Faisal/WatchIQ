import express from "express";

const router = express.Router();

const TTS_MODEL = process.env.TTS_MODEL || "gemini-3.8-flash-tts";
const TTS_VOICE = process.env.TTS_VOICE || "Aoede";
const DEFAULT_STYLE = "warm, friendly and expressive, like a close friend";

// Remember generated audio so the same line is only created once
const cache = new Map();
const MAX_CACHE = 200;

router.post("/speak", async (req, res) => {
  const apiKey = process.env.TTS_API_KEY || process.env.AI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "AI_API_KEY is missing on the server." });
  }

  const text = String(req.body?.text ?? "").trim().slice(0, 600);
  const style = String(req.body?.style ?? DEFAULT_STYLE).slice(0, 150);
  if (!text) return res.status(400).json({ error: "No text to speak." });

  const key = `${TTS_VOICE}|${style}|${text}`;

  try {
    let audio = cache.get(key);

    if (!audio) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${TTS_MODEL}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text, speech_metadata: { style } }],
              },
            ],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { voice: TTS_VOICE } },
            },
          }),
        }
      );

      if (!response.ok) {
        const detail = await response.text();
        console.error("speak failed:", response.status, detail.slice(0, 300));
        return res.status(500).json({ error: `Voice service error (${response.status}).` });
      }

      const data = await response.json();
      const base64 = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64) throw new Error("No audio in the response");

      audio = Buffer.from(base64, "base64"); // a complete WAV file
      if (cache.size >= MAX_CACHE) cache.delete(cache.keys().next().value);
      cache.set(key, audio);
    }

    res.setHeader("Content-Type", "audio/wav");
    res.send(audio);
  } catch (err) {
    console.error("speak failed:", err.message);
    res.status(500).json({ error: "The voice hiccuped. Try again?" });
  }
});

export default router;