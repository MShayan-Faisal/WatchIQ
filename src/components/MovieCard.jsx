import { posterUrl } from "../services/tmdb";

export default function MovieCard({ movie, index, onSelect }) {
  const poster = posterUrl(movie.poster_path);
  const year = movie.release_date?.slice(0, 4);

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(movie)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onSelect(movie);
      }}
      style={{ animationDelay: `${index * 80}ms` }}
      className="animate-pop flex flex-col rounded-2xl overflow-hidden border border-white/20 bg-white/10 backdrop-blur-md cursor-pointer transition hover:scale-105 hover:border-white/50"
    >
      {poster ? (
        <img
          src={poster}
          alt={movie.title}
          loading="lazy"
          className="w-full aspect-[2/3] object-cover"
        />
      ) : (
        <div className="w-full aspect-[2/3] flex items-center justify-center text-5xl bg-black/30">
          🎬
        </div>
      )}

      <div className="p-3 flex flex-col gap-1">
        <h3 className="font-bold leading-tight">{movie.title}</h3>
        <div className="flex items-center gap-2 text-sm text-white/80">
          <span className="text-yellow-300 font-semibold">
            ⭐ {movie.vote_average.toFixed(1)}
          </span>
          {year && <span>• {year}</span>}
        </div>

        {movie.why && (
          <p className="mt-1 rounded-lg bg-fuchsia-500/20 border border-fuchsia-300/30 px-2 py-1 text-xs text-fuchsia-100">
            🤖 {movie.why}
          </p>
        )}

        <p
          className={`text-xs text-white/70 ${
            movie.why ? "line-clamp-2" : "line-clamp-3"
          }`}
        >
          {movie.overview}
        </p>
      </div>
    </article>
  );
}