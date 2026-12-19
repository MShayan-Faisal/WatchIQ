import { useEffect, useState } from "react";
import Background from "../components/Background";
import Robot from "../components/Robot";
import SpeechBubble from "../components/SpeechBubble";
import OptionCard from "../components/OptionCard";
import Results from "../components/Results";
import MovieModal from "../components/MovieModal";
import useTypewriter from "../hooks/useTypewriter";
import useMovies, { useAiPicks } from "../hooks/useMovies";
import { useSpeech } from "../context/SpeechContext";
import { questions, getTheme } from "../data/questions";


// How the robot's voice should sound for each mood
const VOICE_STYLES = {
  happy: "cheerful, bright and excited",
  sad: "soft, gentle and sympathetic, with warm comforting emotion",
  excited: "energetic, thrilled and fast-paced",
  romantic: "warm, soft and dreamy",
  bored: "playful and teasing",
  scared: "low, mysterious and suspenseful",
  relaxed: "calm, slow and soothing",
  curious: "curious, intrigued and animated",
};
const DEFAULT_VOICE_STYLE = "warm, friendly and expressive, like a close friend";

export default function Home() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [page, setPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [region, setRegion] = useState("PK");

  const {
    supported: voiceSupported,
    enabled: voiceOn,
    speaking,
    speak,
    toggle: toggleVoice,
  } = useSpeech();

  const finished = step >= questions.length;
  const question = questions[step];
  const theme = getTheme(answers.mood);

  const { movies, totalPages, loading, error } = useMovies(answers, finished, page);
  const {
    picks,
    intro,
    loading: aiLoading,
    error: aiError,
  } = useAiPicks(answers, movies, finished && !loading);

  let message;
  if (finished) {
    if (error) {
      message = "Oops, I couldn't fetch movies right now 😅";
    } else if (loading || aiLoading) {
      message = "Hmm, let me pick the best ones for you... 🤔";
    } else {
      message =
        intro ||
        "Awesome! Here are some picks I think you'll love 🍿 Tap a movie to see where to watch it.";
    }
  } else if (step === 1 && theme.reaction) {
    message = `${theme.reaction} ${question.text}`;
  } else {
    message = question.text;
  }

  const { displayed, done } = useTypewriter(message);
  // The robot reads every new message aloud (when voice is on), in a mood-matching tone
  const voiceStyle = VOICE_STYLES[answers.mood] ?? DEFAULT_VOICE_STYLE;
  useEffect(() => {
    speak(message, { style: voiceStyle });
  }, [message, voiceStyle, speak]);

  const handleSingle = (value) => {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
    setStep((s) => s + 1);
  };

  const handleMulti = (value) => {
    setAnswers((prev) => {
      const current = prev[question.id] ?? [];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [question.id]: next };
    });
  };

  const goBack = () => setStep((s) => Math.max(0, s - 1));

  const restart = () => {
    setAnswers({});
    setStep(0);
    setPage(1);
    setSelectedMovie(null);
  };

  const showMore = () => setPage((p) => (p < Math.min(totalPages, 10) ? p + 1 : 1));

  return (
    <>
      <Background theme={theme} />

      <main className="relative z-10 min-h-screen flex flex-col">
        <header className="px-8 py-5 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold tracking-wide drop-shadow">
            Watch<span className="text-fuchsia-300">IQ</span>
          </h1>

          {voiceSupported && (
            <button
              onClick={toggleVoice}
              className="px-4 py-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-sm cursor-pointer"
            >
              {voiceOn ? "🔊 Voice on" : "🔇 Voice off"}
            </button>
          )}
        </header>

        <div
          className={`flex-1 w-full max-w-6xl mx-auto px-6 pb-10 grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 ${
            finished ? "items-start" : "items-center"
          }`}
        >
          {/* LEFT: Robot */}
          <div className="flex justify-center lg:sticky lg:top-8">
            <Robot talking={!done || speaking} mood={answers.mood} />
          </div>

          {/* RIGHT: Speech bubble + questions or results */}
          <div className="flex flex-col gap-8">
            <SpeechBubble text={displayed} />

            {done && !finished && (
              <section className="flex flex-col gap-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                  {question.options.map((option, i) => (
                    <OptionCard
                      key={`${question.id}-${option.value}`}
                      index={i}
                      emoji={option.emoji}
                      label={option.label}
                      selected={
                        question.type === "multi"
                          ? (answers[question.id] ?? []).includes(option.value)
                          : answers[question.id] === option.value
                      }
                      onClick={() =>
                        question.type === "multi"
                          ? handleMulti(option.value)
                          : handleSingle(option.value)
                      }
                    />
                  ))}
                </div>

                <div className="flex gap-4">
                  {step > 0 && (
                    <button
                      onClick={goBack}
                      className="px-5 py-2 rounded-full border border-white/30 hover:bg-white/10 cursor-pointer"
                    >
                      ← Back
                    </button>
                  )}
                  {question.type === "multi" && (
                    <button
                      onClick={() => setStep((s) => s + 1)}
                      disabled={(answers[question.id] ?? []).length === 0}
                      className="px-6 py-2 rounded-full bg-fuchsia-500 font-semibold hover:bg-fuchsia-400 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      Continue →
                    </button>
                  )}
                </div>
              </section>
            )}

            {finished && (
              <Results
                movies={movies}
                picks={picks}
                aiLoading={aiLoading}
                aiError={aiError}
                loading={loading}
                error={error}
                canLoadMore={totalPages > 1}
                onMore={showMore}
                onRestart={restart}
                onSelect={setSelectedMovie}
              />
            )}
          </div>
        </div>
      </main>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          region={region}
          onRegionChange={setRegion}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  );
}