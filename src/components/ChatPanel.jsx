import { useEffect, useRef, useState } from "react";
import useChat from "../hooks/useChat";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import { useSpeech } from "../context/SpeechContext";

const SUGGESTIONS = [
  "Who's in it?",
  "Is it worth watching?",
  "What's it about, no spoilers?",
  "What are the best scenes?",
];

const MIC_LANGUAGES = [
  { code: "en-US", label: "English" },
  { code: "hi-IN", label: "Hindi" },
  { code: "ur-PK", label: "Urdu" },
];

export default function ChatPanel({ movieContext }) {
  const { messages, sending, error, send } = useChat(movieContext);
  const {
    supported: voiceSupported,
    enabled: voiceOn,
    speak,
    stop,
    toggle: toggleVoice,
  } = useSpeech();

  const [input, setInput] = useState("");
  const [spoilersOk, setSpoilersOk] = useState(false);
  const [micLang, setMicLang] = useState("en-US");
  const listRef = useRef(null);
  const wasSending = useRef(false);

  // Microphone: the words appear in the box while you talk, then send automatically
  const mic = useSpeechRecognition({
    lang: micLang,
    onResult: (text) => setInput(text),
    onFinal: (text) => {
      setInput("");
      send(text, spoilersOk);
    },
  });

  // Keep the newest message in view
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  // Read the reply aloud when it has finished streaming in
  useEffect(() => {
    if (wasSending.current && !sending) {
      const last = messages[messages.length - 1];
      if (last?.role === "assistant" && last.content) speak(last.content);
    }
    wasSending.current = sending;
  }, [sending, messages, speak]);

  // Go quiet when the chat closes
  useEffect(() => {
    return () => stop();
  }, [stop]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || sending) return;
    send(input, spoilersOk);
    setInput("");
  };

  const handleMic = () => {
    if (mic.listening) {
      mic.stop();
    } else {
      stop(); // don't let the mic hear the robot talking
      mic.start();
    }
  };

  const lastMessage = messages[messages.length - 1];
  const typing = sending && lastMessage?.role === "assistant" && lastMessage.content === "";

  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-black/20 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold">💬 Chat with WatchIQ</h3>
        <div className="flex flex-wrap items-center gap-3">
          {voiceSupported && (
            <button
              onClick={toggleVoice}
              className="px-3 py-1 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-xs cursor-pointer"
            >
              {voiceOn ? "🔊 Voice on" : "🔇 Voice off"}
            </button>
          )}
          <label className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
            <input
              type="checkbox"
              checked={spoilersOk}
              onChange={(e) => setSpoilersOk(e.target.checked)}
              className="accent-fuchsia-500 cursor-pointer"
            />
            I've watched it, spoilers OK
          </label>
        </div>
      </div>

      {/* Messages */}
      <div ref={listRef} className="flex flex-col gap-3 h-72 overflow-y-auto pr-1">
        <div className="self-start max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-2 text-sm">
          Hey! I'm WatchIQ 🤖 Ask me anything about {movieContext.title}. I'll keep it
          spoiler-free unless you switch the toggle on.
        </div>

        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2 text-sm ${
              m.role === "user"
                ? "self-end rounded-br-sm bg-fuchsia-500"
                : "self-start rounded-bl-sm bg-white/10"
            }`}
          >
            {m.content || (typing && i === messages.length - 1 ? "..." : "")}
          </div>
        ))}

        {typing && <span className="sr-only">WatchIQ is typing</span>}
      </div>

      {(error || mic.error) && (
        <p className="rounded-lg bg-red-500/20 border border-red-400/40 px-3 py-2 text-sm">
          {error || mic.error}
        </p>
      )}

      {/* Quick questions */}
      {messages.length === 0 && (
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s, spoilersOk)}
              disabled={sending}
              className="px-3 py-1 rounded-full text-xs bg-white/10 border border-white/20 hover:bg-white/20 disabled:opacity-40 cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        {mic.supported && (
          <button
            type="button"
            onClick={handleMic}
            disabled={sending}
            aria-label={mic.listening ? "Stop listening" : "Speak your question"}
            className={`w-10 h-10 shrink-0 rounded-full border disabled:opacity-40 cursor-pointer ${
              mic.listening
                ? "bg-red-500 border-red-300 animate-pulse"
                : "bg-white/10 border-white/20 hover:bg-white/20"
            }`}
          >
            {mic.listening ? "⏹" : "🎤"}
          </button>
        )}
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mic.listening ? "Listening..." : "Ask about the movie..."}
          maxLength={500}
          className="flex-1 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-sm outline-none focus:border-fuchsia-300"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          className="px-5 py-2 rounded-full bg-fuchsia-500 font-semibold hover:bg-fuchsia-400 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          Send
        </button>
      </form>

      {mic.supported && (
        <label className="flex items-center gap-2 text-xs text-white/60">
          Mic language:
          <select
            value={micLang}
            onChange={(e) => setMicLang(e.target.value)}
            className="bg-slate-800 border border-white/20 rounded px-2 py-1 cursor-pointer"
          >
            {MIC_LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
      )}
    </section>
  );
}