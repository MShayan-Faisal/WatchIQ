const PARTICLES = [
  { left: "5%", delay: "0s", duration: "14s", size: "2rem" },
  { left: "15%", delay: "4s", duration: "18s", size: "1.5rem" },
  { left: "25%", delay: "8s", duration: "13s", size: "2.5rem" },
  { left: "35%", delay: "2s", duration: "16s", size: "1.8rem" },
  { left: "45%", delay: "10s", duration: "19s", size: "2.2rem" },
  { left: "55%", delay: "6s", duration: "15s", size: "1.6rem" },
  { left: "65%", delay: "1s", duration: "17s", size: "2.4rem" },
  { left: "75%", delay: "9s", duration: "14s", size: "1.7rem" },
  { left: "85%", delay: "5s", duration: "18s", size: "2.1rem" },
  { left: "95%", delay: "12s", duration: "16s", size: "1.9rem" },
];

export default function Background({ theme }) {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none transition-colors duration-1000"
      style={{ backgroundColor: theme.base }}
    >
      <div
        className="absolute -top-32 -left-32 w-[32rem] h-[32rem] rounded-full blur-3xl opacity-70 animate-drift transition-colors duration-1000"
        style={{ backgroundColor: theme.blobs[0] }}
      />
      <div
        className="absolute top-1/3 -right-40 w-[36rem] h-[36rem] rounded-full blur-3xl opacity-60 animate-drift-slow transition-colors duration-1000"
        style={{ backgroundColor: theme.blobs[1] }}
      />
      <div
        className="absolute -bottom-40 left-1/4 w-[30rem] h-[30rem] rounded-full blur-3xl opacity-60 animate-drift transition-colors duration-1000"
        style={{ backgroundColor: theme.blobs[2] }}
      />

      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute bottom-0 animate-rise"
          style={{
            left: p.left,
            fontSize: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          {theme.particles[i % theme.particles.length]}
        </span>
      ))}
    </div>
  );
}