export async function fetchAiPicks(answers, movies) {
  const candidates = movies.map((m) => ({
    id: m.id,
    title: m.title,
    year: m.release_date?.slice(0, 4),
    rating: m.vote_average,
    overview: m.overview,
  }));

  const res = await fetch("/api/recommend", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answers, candidates }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `AI request failed (${res.status})`);
  }

  return res.json(); // { intro, picks: [{ id, why }] }
}