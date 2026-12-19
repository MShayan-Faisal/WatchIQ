const OUTLINE = "#1e293b";
const BLUE = "#7ea6c9";
const LIGHT_BLUE = "#8fb3d3";
const NAVY = "#3b4a8c";
const RIB = "#8da2ee";
const PINK = "#f472b6";
const HEART = "M0 5 C-7 0 -7 -6 -3.5 -6 C-1.5 -6 0 -4.5 0 -3.5 C0 -4.5 1.5 -6 3.5 -6 C7 -6 7 0 0 5 Z";

function Ribs({ x, y, w, h, gap = 8 }) {
  const lines = [];
  for (let ly = y + gap; ly < y + h - 4; ly += gap) {
    lines.push(
      <line
        key={ly}
        x1={x + 3}
        x2={x + w - 3}
        y1={ly}
        y2={ly}
        stroke={RIB}
        strokeWidth="2"
        strokeLinecap="round"
      />
    );
  }
  return <>{lines}</>;
}

function Eye({ cx, cy }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="25" fill="white" stroke={OUTLINE} strokeWidth="3" />
      <circle cx={cx} cy={cy} r="18" fill={OUTLINE} />
      <path
        d={HEART}
        fill="white"
        transform={`translate(${cx} ${cy - 1}) scale(1.6)`}
      />
      <circle cx={cx + 9} cy={cy - 9} r="2.5" fill="white" />
    </g>
  );
}

export default function Robot({ talking, mood }) {
  return (
    <div className="animate-float w-64 sm:w-72 lg:w-96">
      <svg
        viewBox="0 0 310 350"
        className="w-full h-auto drop-shadow-2xl"
        xmlns="http://www.w3.org/2000/svg"
        stroke={OUTLINE}
        strokeLinejoin="round"
      >
        {/* Left arm (hanging) */}
        <g transform="translate(78 204) rotate(8)">
          <rect x="-13" y="0" width="26" height="66" rx="12" fill={NAVY} strokeWidth="3" />
          <Ribs x={-13} y={0} w={26} h={66} />
          <ellipse cx="0" cy="74" rx="14" ry="10" fill="#e5e7eb" strokeWidth="3" />
        </g>

        {/* Right arm (waving) */}
        <g transform="translate(222 214) rotate(30)">
          <g className="animate-wave">
            <rect x="-13" y="-72" width="26" height="76" rx="12" fill={NAVY} strokeWidth="3" />
            <Ribs x={-13} y={-72} w={26} h={76} />
            <ellipse cx="0" cy="-80" rx="13" ry="11" fill="#e5e7eb" strokeWidth="3" />
          </g>
        </g>

        {/* Legs */}
        <rect x="100" y="280" width="36" height="46" rx="6" fill={NAVY} strokeWidth="3" />
        <Ribs x={100} y={280} w={36} h={46} />
        <rect x="164" y="280" width="36" height="46" rx="6" fill={NAVY} strokeWidth="3" />
        <Ribs x={164} y={280} w={36} h={46} />
        <ellipse cx="116" cy="330" rx="24" ry="10" fill="#e5e7eb" strokeWidth="3" />
        <ellipse cx="184" cy="330" rx="24" ry="10" fill="#e5e7eb" strokeWidth="3" />

        {/* Neck */}
        <rect x="136" y="174" width="28" height="14" fill={NAVY} strokeWidth="3" />

        {/* Body */}
        <rect x="75" y="186" width="150" height="100" rx="14" fill={LIGHT_BLUE} strokeWidth="3" />

        {/* Chest panel */}
        <rect x="166" y="198" width="48" height="76" rx="8" fill={BLUE} strokeWidth="3" />
        <path d={HEART} fill={PINK} stroke="none" transform="translate(190 212) scale(1.2)" />
        <rect x="174" y="224" width="32" height="20" rx="3" fill="white" strokeWidth="2" />
        <polyline
          points="178,236 184,236 188,229 193,243 197,236 202,236"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="180" cy="262" r="3.5" fill={NAVY} strokeWidth="1.5" />
        <circle cx="190" cy="262" r="3.5" fill={NAVY} strokeWidth="1.5" />
        <circle cx="200" cy="262" r="3.5" fill={NAVY} strokeWidth="1.5" />

        {/* Ears */}
        <rect x="46" y="108" width="14" height="34" rx="6" fill="#9ca3af" strokeWidth="3" />
        <rect x="240" y="108" width="14" height="34" rx="6" fill={NAVY} strokeWidth="3" />

        {/* Head */}
        <rect x="60" y="68" width="180" height="110" rx="18" fill={BLUE} strokeWidth="3" />
        <rect x="72" y="76" width="156" height="12" rx="6" fill="white" opacity="0.15" stroke="none" />

        {/* Eyes (blink together) */}
        <g
          className="animate-blink"
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <Eye cx={108} cy={118} />
          <Eye cx={192} cy={118} />
        </g>

        {/* Mouth */}
        {talking ? (
          <ellipse
            cx="150"
            cy="153"
            rx="9"
            ry="7"
            fill="#be185d"
            strokeWidth="2.5"
            className="animate-talk"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          />
        ) : (
          <path
            d={mood === "sad" ? "M138 158 Q150 147 162 158" : "M138 149 Q150 162 162 149"}
            fill="none"
            stroke={PINK}
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}

        {/* Heart antenna */}
        <path
          d="M150 68 C150 56 126 50 126 34 C126 22 144 18 150 32 C156 18 174 22 174 34 C174 50 150 56 150 68"
          fill="none"
          stroke={PINK}
          strokeWidth="5"
          strokeLinecap="round"
          className="animate-glow"
          style={{ filter: "drop-shadow(0 0 6px #f472b6)" }}
        />
      </svg>
    </div>
  );
}