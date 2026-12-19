import { useEffect, useRef, useState } from "react";
import { streamChat } from "../services/chat";

export default function useChat(movieContext) {
  const [messages, setMessages] = useState([]); // [{ role, content }]
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  // Cancel any reply still streaming when the chat closes
  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const send = async (text, spoilersOk) => {
    const content = text.trim();
    if (!content || sending) return;

    const history = [...messages, { role: "user", content }];
    // Add the user's message and an empty assistant bubble to fill in
    setMessages([...history, { role: "assistant", content: "" }]);
    setSending(true);
    setError(null);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamChat({
        movie: movieContext,
        messages: history,
        spoilersOk,
        signal: controller.signal,
        onToken: (chunk) =>
          setMessages((prev) => {
            const copy = [...prev];
            const last = copy[copy.length - 1];
            copy[copy.length - 1] = { ...last, content: last.content + chunk };
            return copy;
          }),
      });
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message);
        // Remove the empty bubble if nothing arrived
        setMessages((prev) =>
          prev[prev.length - 1]?.content === "" ? prev.slice(0, -1) : prev
        );
      }
    } finally {
      setSending(false);
    }
  };

  return { messages, sending, error, send };
}