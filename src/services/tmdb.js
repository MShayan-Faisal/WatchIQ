import { moodGenres, industryLanguages } from "../data/movieMapping";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const IMG = "https://image.tmdb.org/t/p";
export const posterUrl = (path) => (path ? `${IMG}/w342${path}` : null);
export const backdropUrl = (path) => (path ? `${IMG}/w780${path}` : null);
export const logoUrl = (path) => (path ? `${IMG}/w92${path}` : null);

const yearsAgo = (n) => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - n);
  return d.toISOString().slice(0, 10);
};

// One place for every TMDB request
async function request(path, extraParams = {}) {
  if (!API_KEY) {
    throw new Error(
      "Missing TMDB API key. Add VITE_TMDB_API_KEY to .env.local and restart the dev server."
    );
  }

  const params = new URLSearchParams({
    api_key: API_KEY,
    language: "en-US",
    ...extraParams,
  });

  const res = await fetch(`${BASE_URL}${path}?${params}`);
  if (!res.ok) {
    throw new Error(`TMDB request failed (${res.status}). Check your API key.`);
  }
  return res.json();
}

// Turns the user's answers into TMDB filters
function buildParams(answers, page) {
  const params = {
    include_adult: "false",
    sort_by: "popularity.desc",
    "vote_average.gte": "6",
    "vote_count.gte": "100",
    page: String(page),
  };

  if (moodGenres[answers.mood]) {
    params.with_genres = moodGenres[answers.mood];
  }

  const industries = answers.industry ?? [];
  if (industries.length > 0 && !industries.includes("any")) {
    const langs = industries.map((i) => industryLanguages[i]).filter(Boolean);
    if (langs.length > 0) params.with_original_language = langs.join("|");
  }

  if (answers.company === "family") {
    params.without_genres = "27,53,10752";
  }

  if (answers.length === "short") {
    params["with_runtime.lte"] = "95";
  } else if (answers.length === "medium") {
    params["with_runtime.gte"] = "90";
    params["with_runtime.lte"] = "140";
  } else if (answers.length === "long") {
    params["with_runtime.gte"] = "140";
  }

  if (answers.era === "new") {
    params["primary_release_date.gte"] = yearsAgo(3);
  } else if (answers.era === "classic") {
    params["primary_release_date.lte"] = "2000-12-31";
  }

  return params;
}

export async function fetchMovies(answers, page = 1) {
  const data = await request("/discover/movie", buildParams(answers, page));
  return { movies: data.results, totalPages: data.total_pages };
}

export function fetchMovieDetails(id) {
  return request(`/movie/${id}`, { append_to_response: "videos,credits" });
}

export async function fetchWatchProviders(id) {
  const data = await request(`/movie/${id}/watch/providers`);
  return data.results ?? {};
}