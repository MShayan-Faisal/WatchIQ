import { useEffect, useState } from "react";
import { fetchMovieDetails, fetchWatchProviders } from "../services/tmdb";

export default function useMovieDetails(movieId) {
  const [details, setDetails] = useState(null);
  const [providers, setProviders] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setDetails(null);

    // Run both requests at the same time
    Promise.all([fetchMovieDetails(movieId), fetchWatchProviders(movieId)])
      .then(([detailsData, providersData]) => {
        if (cancelled) return;
        setDetails(detailsData);
        setProviders(providersData);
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
  }, [movieId]);

  return { details, providers, loading, error };
}