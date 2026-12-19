export default function SpeechBubble({ text }) {
  return (
    <div className="relative max-w-xl min-h-[4.5rem] rounded-2xl bg-white text-slate-900 px-6 py-4 text-lg font-medium shadow-lg">
      <span className="absolute -top-2 left-10 lg:top-1/2 lg:-left-2 lg:-translate-y-1/2 w-4 h-4 bg-white rotate-45" />
      {text}
    </div>
  );
}