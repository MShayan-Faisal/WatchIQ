import MovieCard from "./MovieCard";

function Skeleton() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 animate-pulse">
      <div className="w-full aspect-[2/3] bg-white/10" />
      <div className="p-3 flex flex-col gap-2">
        <div className="h-4 w-3/4 rounded bg-white/20" />
        <div className="h-3 w-1/2 rounded bg-white/20" />
      </div>
    </div>
  );
}

export default function Results({
  movies,
  picks,
  aiLoading,
  aiError,
  loading,
  error,
  onMore,
  onRestart,
  onSelect,
  canLoadMore,
}) {
  if (error) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="rounded-xl bg-red-500/20 border border-red-400/40 p-4">{error}</p>
        <button
          onClick={onRestart}
          className="px-6 py-2 rounded-full bg-fuchsia-500 font-semibold hover:bg-fuchsia-400 cursor-pointer"
        >
          Start over
        </button>
      </div>
    );
  }

  // If the AI answered, show its picks in its order. Otherwise show TMDB's list.
  const byId = new Map(movies.map((m) => [m.id, m]));
  const shown =
    picks.length > 0
      ? picks
          .map((p) => (byId.has(p.id) ? { ...byId.get(p.id), why: p.why } : null))
          .filter(Boolean)
      : movies.slice(0, 9);

  return (
    <section className="flex flex-col gap-6">
      {!loading && aiLoading && (
        <p className="text-sm text-fuchsia-200 animate-pulse">
          🤖 Picking the best ones for you...
        </p>
      )}
      {!loading && aiError && (
        <p className="text-xs text-white/50">
          AI picks unavailable ({aiError}). Showing popular matches instead.
        </p>
      )}
      {!loading && picks.length > 0 && (
        <p className="text-xs text-white/60">✨ Picked and ordered by AI for your mood</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)
          : shown.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} onSelect={onSelect} />
            ))}
      </div>

      {!loading && movies.length === 0 && (
        <p className="text-white/80">
          No movies matched that combination. Try different answers!
        </p>
      )}

      <div className="flex flex-wrap gap-4">
        {canLoadMore && (
          <button
            onClick={onMore}
            disabled={loading || aiLoading}
            className="px-6 py-2 rounded-full bg-fuchsia-500 font-semibold hover:bg-fuchsia-400 disabled:opacity-40 cursor-pointer"
          >
            🔄 Show different movies
          </button>
        )}
        <button
          onClick={onRestart}
          className="px-5 py-2 rounded-full border border-white/30 hover:bg-white/10 cursor-pointer"
        >
          Start over
        </button>
      </div>

      <p className="text-xs text-white/50">
        This product uses the TMDB API but is not endorsed or certified by TMDB.
      </p>
    </section>
  );
}