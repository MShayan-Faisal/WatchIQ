import { useEffect, useState } from "react";
import { fetchMovies } from "../services/tmdb";
import { fetchAiPicks } from "../services/ai";

export default function useMovies(answers, enabled, page) {
  const [movies, setMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!enabled) {
      setMovies((m) => (m.length ? [] : m));
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchMovies(answers, page)
      .then((data) => {
        if (cancelled) return;
        setMovies(data.movies);
        setTotalPages(data.totalPages);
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
  }, [enabled, page, answers]);

  return { movies, totalPages, loading, error };
}

export function useAiPicks(answers, movies, ready) {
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