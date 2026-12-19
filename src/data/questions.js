export const questions = [
  {
    id: "mood",
    text: "Hey! I'm WatchIQ 🤖 How are you feeling right now?",
    type: "single",
    options: [
      { value: "happy", label: "Happy", emoji: "😄" },
      { value: "sad", label: "Sad", emoji: "😢" },
      { value: "excited", label: "Excited", emoji: "🤩" },
      { value: "romantic", label: "Romantic", emoji: "😍" },
      { value: "bored", label: "Bored", emoji: "😐" },
      { value: "scared", label: "Want thrills", emoji: "😱" },
      { value: "relaxed", label: "Relaxed", emoji: "😌" },
      { value: "curious", label: "Curious", emoji: "🤔" },
    ],
  },
  {
    id: "industry",
    text: "What kind of movies are you in the mood for? Pick as many as you like.",
    type: "multi",
    options: [
      { value: "bollywood", label: "Bollywood", emoji: "🎬" },
      { value: "hollywood", label: "Hollywood", emoji: "🌟" },
      { value: "south", label: "South Indian", emoji: "🔥" },
      { value: "pakistani", label: "Pakistani", emoji: "🎭" },
      { value: "korean", label: "Korean", emoji: "🇰🇷" },
      { value: "anime", label: "Anime", emoji: "🍥" },
      { value: "any", label: "Surprise me", emoji: "🎲" },
    ],
  },
  {
    id: "company",
    text: "Got it! Who's watching with you?",
    type: "single",
    options: [
      { value: "alone", label: "Just me", emoji: "🧍" },
      { value: "partner", label: "Partner", emoji: "💑" },
      { value: "friends", label: "Friends", emoji: "🧑‍🤝‍🧑" },
      { value: "family", label: "Family", emoji: "👨‍👩‍👧" },
    ],
  },
  {
    id: "length",
    text: "How much time do you have tonight?",
    type: "single",
    options: [
      { value: "short", label: "Under 90 min", emoji: "⚡" },
      { value: "medium", label: "About 2 hours", emoji: "⏱️" },
      { value: "long", label: "Long epic is fine", emoji: "🛋️" },
    ],
  },
  {
    id: "era",
    text: "Last one! New releases or classics?",
    type: "single",
    options: [
      { value: "new", label: "Latest releases", emoji: "🆕" },
      { value: "classic", label: "Old classics", emoji: "📼" },
      { value: "any", label: "Doesn't matter", emoji: "🎞️" },
    ],
  },
];

/* ---------- Mood themes (background colors + robot reactions) ---------- */

export const defaultTheme = {
  base: "#1e1b4b",
  blobs: ["#7c3aed", "#ec4899", "#06b6d4"],
  particles: ["🎬", "🍿", "✨", "⭐"],
  reaction: "",
};

export const moodThemes = {
  happy: {
    base: "#7c2d12",
    blobs: ["#facc15", "#fb923c", "#f472b6"],
    particles: ["😄", "✨", "🌈", "🎉"],
    reaction: "Yay, love the energy! 😄 Let's keep that smile going.",
  },
  sad: {
    base: "#0f172a",
    blobs: ["#1d4ed8", "#4338ca", "#0e7490"],
    particles: ["🌧️", "💧", "☁️", "🫂"],
    reaction:
      "Oh, I'm sorry you're feeling down 😢 Let's find something to lift your mood.",
  },
  excited: {
    base: "#4c0519",
    blobs: ["#f43f5e", "#f97316", "#eab308"],
    particles: ["🎉", "🔥", "⚡", "🚀"],
    reaction: "Woohoo! 🤩 That energy deserves an epic movie.",
  },
  romantic: {
    base: "#500724",
    blobs: ["#ec4899", "#f43f5e", "#a855f7"],
    particles: ["💖", "💕", "🌹", "✨"],
    reaction: "Aww, somebody's in a lovely mood 💖 Let's find something dreamy.",
  },
  bored: {
    base: "#134e4a",
    blobs: ["#14b8a6", "#6366f1", "#f59e0b"],
    particles: ["🎲", "🍿", "🎮", "⚡"],
    reaction: "Bored? Not for long 😎 I've got you covered.",
  },
  scared: {
    base: "#1a0b2e",
    blobs: ["#7f1d1d", "#581c87", "#1e293b"],
    particles: ["👻", "🦇", "🕷️", "🎃"],
    reaction: "Ooh, you want chills! 😱 Let's get your heart racing.",
  },
  relaxed: {
    base: "#064e3b",
    blobs: ["#10b981", "#38bdf8", "#a3e635"],
    particles: ["🍃", "☁️", "🌿", "☕"],
    reaction: "Nice, a calm vibe 😌 Let's find something cozy.",
  },
  curious: {
    base: "#1e1b4b",
    blobs: ["#6366f1", "#22d3ee", "#a78bfa"],
    particles: ["🔍", "✨", "💡", "🧠"],
    reaction: "Ooh, curious mind! 🤔 Let's find something that makes you think.",
  },
};

export const getTheme = (mood) => moodThemes[mood] ?? defaultTheme;