// TMDB genre IDs
// 28 Action, 12 Adventure, 16 Animation, 35 Comedy, 80 Crime, 99 Documentary,
// 18 Drama, 10751 Family, 14 Fantasy, 27 Horror, 10402 Music, 9648 Mystery,
// 10749 Romance, 878 Sci-Fi, 53 Thriller, 10752 War

// "|" means OR in TMDB (any of these genres)
export const moodGenres = {
  happy: "35|10751|16|10402",
  sad: "35|10751|16|14", // feel-good picks to lift the mood
  excited: "28|12|878",
  romantic: "10749|35",
  bored: "28|35|53|9648",
  scared: "27|53|9648",
  relaxed: "35|10751|16|10749",
  curious: "9648|878|99|18",
};

// TMDB uses the original language code of the movie
export const industryLanguages = {
  bollywood: "hi",
  hollywood: "en",
  south: "ta|te|ml|kn",
  pakistani: "ur|pa",
  korean: "ko",
  anime: "ja",
};