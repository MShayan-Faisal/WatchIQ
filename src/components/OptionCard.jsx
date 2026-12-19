export default function OptionCard({ emoji, label, selected, onClick, index }) {
  return (
    <button
      onClick={onClick}
      style={{ animationDelay: `${index * 80}ms` }}
      className={`animate-pop flex flex-col items-center gap-2 rounded-2xl border-2 px-4 py-5 cursor-pointer backdrop-blur-md transition hover:scale-105 ${
        selected
          ? "border-white bg-white/30 shadow-lg"
          : "border-white/20 bg-white/10 hover:bg-white/20"
      }`}
    >
      <span className="text-4xl">{emoji}</span>
      <span className="font-semibold">{label}</span>
    </button>
  );
}