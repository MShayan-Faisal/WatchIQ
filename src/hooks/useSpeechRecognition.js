import { useEffect, useRef, useState } from "react";

const SpeechRecognition =
  typeof window !== "undefined"
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : null;

const ERROR_TEXT = {
  "not-allowed": "Microphone is blocked. Allow it from the lock icon in the address bar.",
  "service-not-allowed": "Microphone is blocked. Allow it from the lock icon in the address bar.",
  "no-speech": "I didn't hear anything. Try again.",
  "audio-capture": "No microphone found.",
  network: "Couldn't reach the browser's speech service. Use Chrome or Edge, turn off VPN or ad-blockers, or type your question instead.",
  "language-not-supported": "That language isn't supported by your browser.",
};

export default function useSpeechRecognition({ lang = "en-US", onResult, onFinal }) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState(null);
  const recognitionRef = useRef(null);
  const callbacks = useRef({ onResult, onFinal });

  // Always call the latest versions of the callbacks
  useEffect(() => {
    callbacks.current = { onResult, onFinal };
  });

  // Stop the microphone if the component disappears
  useEffect(() => {
    return () => recognitionRef.current?.abort();
  }, []);

  const start = () => {
    if (!SpeechRecognition || listening) return;
    setError(null);

    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((r) => r[0].transcript)
        .join("")
        .trim();
      const isFinal = event.results[event.results.length - 1].isFinal;

      callbacks.current.onResult?.(transcript);
      if (isFinal && transcript) callbacks.current.onFinal?.(transcript);
    };

    recognition.onerror = (event) => {
      setError(ERROR_TEXT[event.error] ?? `Mic error: ${event.error}`);
      setListening(false);
    };

    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const stop = () => recognitionRef.current?.stop();

  return { supported: Boolean(SpeechRecognition), listening, error, start, stop };
}