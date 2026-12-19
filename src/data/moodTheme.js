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