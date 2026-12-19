# 🤖 WatchIQ

**An AI movie buddy.** A friendly robot asks how you're feeling and what you want to watch, picks movies for you, shows ratings and where to stream them, and chats about the movie like a friend. It can even talk back.

**Live site:** https://waatchiq.netlify.app

<!-- Add a screenshot: save it as docs/screenshot.png, then replace this line with
![WatchIQ screenshot](docs/screenshot.png) -->
<img width="1668" height="951" alt="Screenshot 2026-12-19 102751" src="https://github.com/user-attachments/assets/96ec81e2-503f-4aee-83f8-fac67da60e34" />
<img width="1187" height="783" alt="Screenshot 2026-12-19 102629" src="https://github.com/user-attachments/assets/7abc2703-6c7f-4c8e-9e69-7e8f07eab56c" />
<img width="1644" height="951" alt="Screenshot 2026-12-19 102652" src="https://github.com/user-attachments/assets/4968d562-8845-4885-82cf-d83cf4f5f1b8" />
<img width="772" height="829" alt="Screenshot 2026-12-19 102732" src="https://github.com/user-attachments/assets/1daabada-eb81-4c0c-bd7a-8de818f0a47f" />




## ✨ Features

- 🎭 **Animated robot** that reacts to your mood, with a background that changes colour and floating emojis for each mood
- ❓ **Five quick questions**: mood, movie type (Bollywood, Hollywood, South Indian, Pakistani, Korean, Anime), who's watching, time available and era
- 🎬 **Movie picks from TMDB**, ordered and explained by AI ("why this fits your mood")
- 📺 **Where to watch** (Netflix, Prime Video and more) with a country selector
- 🎞️ **Movie details**: poster, rating, runtime, genres, cast and trailer link
- 💬 **Friend-style chat** about any movie, with streaming replies, a spoiler toggle, and replies in your language (English, Hindi, Urdu, Roman Urdu)
- 🔊 **Expressive female voice** that changes tone with your mood, with a browser-voice fallback
- 🎤 **Voice input** in Chrome and Edge

## 🧰 Tech stack

| Area | Tools |
|---|---|
| Frontend | React, Vite, Tailwind CSS |
| Backend | Netlify Functions (production), Express (local development) |
| AI | Google Gemini API (text through the OpenAI-compatible endpoint, plus Gemini text-to-speech) |
| Movie data | TMDB API (movies, ratings, posters, streaming providers) |
| Hosting | Netlify |

## 🚀 Run it locally

You need **Node.js 20.19 or newer** (22 recommended).

```bash
git clone https://github.com/MShayan-Faisal/WatchIQ.git
cd WatchIQ
npm install
```

Create a file named `.env.local` in the project root:

```
VITE_TMDB_API_KEY=your_tmdb_key
AI_API_KEY=your_google_ai_studio_key
AI_MODEL=gemini-3.5-flash-lite
TTS_MODEL=gemini-3.8-flash-tts
TTS_VOICE=Aoede
```

Start the app and the local API server in two terminals:

```bash
# Terminal 1: the website
npm run dev

# Terminal 2: the API (AI picks, chat, voice)
npm run server
```

Open the address Vite prints (usually http://localhost:5173).

### Getting the keys

- **TMDB:** create a free account at [themoviedb.org](https://www.themoviedb.org), then go to **Settings → API** and copy the *API Key (v3 auth)*.
- **Google AI Studio:** sign in at [aistudio.google.com](https://aistudio.google.com) and create an API key. The free tier needs no credit card.

Model names change over time. If you get a "model not found" error, pick a current model ID in AI Studio and update `AI_MODEL` or `TTS_MODEL`.

## 🔐 Environment variables

| Variable | Used for | Notes |
|---|---|---|
| `VITE_TMDB_API_KEY` | Movie data in the browser | Public by design (built into the site) |
| `AI_API_KEY` | AI picks, chat and voice | **Secret.** Stays on the server, never in the browser |
| `AI_MODEL` | Model for picks and chat | e.g. `gemini-3.5-flash-lite` |
| `TTS_MODEL` | Voice model | e.g. `gemini-3.8-flash-tts` |
| `TTS_VOICE` | Voice name | e.g. `Aoede` |

Never commit `.env.local`. It is already ignored by `.gitignore`.

## 📁 Project structure

```
WatchIQ/
├── netlify/functions/api.mjs   # Production API: /api/recommend, /api/chat, /api/speak
├── server/                     # Local development API (Express)
│   ├── index.js
│   └── speak.js
├── src/
│   ├── components/             # Robot, Background, MovieCard, MovieModal, ChatPanel, ...
│   ├── context/                # SpeechContext (voice shared across the app)
│   ├── data/                   # Questions, mood themes, TMDB mapping
│   ├── hooks/                  # useMovies, useChat, useTypewriter, useSpeechRecognition, ...
│   ├── pages/                  # Home page
│   └── services/               # TMDB, AI and chat requests
├── netlify.toml
└── vite.config.js
```

## 🌐 Deploying to Netlify

1. Push the project to GitHub (without `.env.local`).
2. On Netlify, choose **Add new project → Import an existing project** and select the repo. The build settings come from `netlify.toml`.
3. Add the environment variables from the table above in **Site configuration → Environment variables**. Mark `AI_API_KEY` as a secret.
4. Add `SECRETS_SCAN_OMIT_KEYS` with the value `VITE_TMDB_API_KEY`, because that key is public in the built site by design.
5. Deploy. Every push to `main` redeploys automatically.

## ⚠️ Notes

- Voice input uses the browser's speech recognition, which works in Chrome and Edge and needs an internet connection.
- The free Gemini tier has rate limits. If they are reached, movie results still work and the AI lines, chat and voice pause for a while.
- Streaming availability depends on the country selected and on the data TMDB has for it.

## 🙏 Credits

- This product uses the TMDB API but is not endorsed or certified by TMDB.
- Streaming availability data provided by JustWatch.
