import { useEffect, useState } from "react";
import useMovieDetails from "../hooks/useMovieDetails";
import WatchProviders from "./WatchProviders";
import ChatPanel from "./ChatPanel";
import { backdropUrl, posterUrl } from "../services/tmdb";

export default function MovieModal({ movie, region, onRegionChange, onClose }) {
  const { details, providers, loading, error } = useMovieDetails(movie.id);
  const [chatOpen, setChatOpen] = useState(false);

  // Close on Escape + stop the page behind from scrolling
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  // Show basic info instantly, full details when they arrive
  const info = details ?? movie;
  const backdrop = backdropUrl(info.backdrop_path);
  const poster = posterUrl(info.poster_path);
  const year = info.release_date?.slice(0, 4);
  const runtime = details?.runtime
    ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`
    : null;
  const trailer = details?.videos?.results?.find(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  );

  // What the AI knows about this movie when you chat
  const movieContext = {
    title: info.title,
    year,
    tagline: details?.tagline,
    overview: info.overview,
    genres: details?.genres?.map((g) => g.name) ?? [],
    runtime: details?.runtime,
    rating: info.vote_average,
    director: details?.credits?.crew?.find((c) => c.job === "Director")?.name,
    cast: details?.credits?.cast?.slice(0, 6).map((c) => c.name) ?? [],
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={info.title}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900/95 border border-white/20 shadow-2xl animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 cursor-pointer"
        >
          ✕
        </button>

        {/* Backdrop */}
        <div className="relative h-48 sm:h-64">
          {backdrop ? (
            <img
              src={backdrop}
              alt=""
              className="w-full h-full object-cover rounded-t-3xl"
            />
          ) : (
            <div className="w-full h-full rounded-t-3xl bg-linear-to-r from-fuchsia-700 to-indigo-700" />
          )}
          <div className="absolute inset-0 bg-linear-to-t from-slate-900 to-transparent" />
        </div>

        {/* Header: poster + title */}
        <div className="relative -mt-20 px-6 flex gap-5">
          {poster && (
            <img
              src={poster}
              alt={info.title}
              className="hidden sm:block w-40 rounded-xl shadow-xl self-start border border-white/20"
            />
          )}
          <div className="flex flex-col gap-2 sm:pt-20">
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">{info.title}</h2>
            {details?.tagline && (
              <p className="italic text-white/70">{details.tagline}</p>
            )}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/80">
              <span className="text-yellow-300 font-semibold">
                ⭐ {info.vote_average?.toFixed(1)}
              </span>
              {year && <span>{year}</span>}
              {runtime && <span>{runtime}</span>}
            </div>
            {details?.genres?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {details.genres.map((g) => (
                  <span
                    key={g.id}
                    className="px-3 py-1 rounded-full text-xs bg-white/10 border border-white/20"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="px-6 pt-6 pb-8 flex flex-col gap-6">
          {error && (
            <p className="rounded-xl bg-red-500/20 border border-red-400/40 p-3 text-sm">
              {error}
            </p>
          )}

          {movie.why && (
            <p className="rounded-xl bg-fuchsia-500/20 border border-fuchsia-300/30 px-3 py-2 text-sm text-fuchsia-100">
              🤖 {movie.why}
            </p>
          )}

          <p className="text-white/85 leading-relaxed">{info.overview}</p>

          <div className="flex flex-wrap gap-3">
            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 rounded-full bg-fuchsia-500 font-semibold hover:bg-fuchsia-400"
              >
                ▶ Watch trailer
              </a>
            )}
            <button
              onClick={() => setChatOpen((open) => !open)}
              className="px-5 py-2 rounded-full border border-fuchsia-300/60 font-semibold hover:bg-white/10 cursor-pointer"
            >
              {chatOpen ? "✕ Hide chat" : "💬 Chat about this movie"}
            </button>
          </div>

          {chatOpen && <ChatPanel movieContext={movieContext} />}

          <WatchProviders
            providers={providers}
            region={region}
            onRegionChange={onRegionChange}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}