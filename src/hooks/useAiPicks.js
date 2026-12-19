import { useEffect, useState } from "react";
import { fetchAiPicks } from "../services/ai";

export default function useAiPicks(answers, movies, ready) {
  const [picks, setPicks] = useState([]);
  const [intro, setIntro] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setPicks([]);
    setIntro("");
    setError(null);

    if (!ready || movies.length === 0) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetchAiPicks(answers, movies)
      .then((data) => {
        if (cancelled) return;
        setPicks(data.picks ?? []);
        setIntro(data.intro ?? "");
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [answers, movies, ready]);

  return { picks, intro, loading, error };
}