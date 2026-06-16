import type { CSSProperties } from "react";

type SvgProps = {
  className?: string;
  style?: CSSProperties;
};

const PETAL_ANGLES = [0, 72, 144, 216, 288];

/* A stylized, front-facing hibiscus: five soft petals, a golden eye and the
   flower's signature stamen column curling forward. */
export function Hibiscus({ className, style }: SvgProps) {
  return (
    <svg
      viewBox="-72 -72 144 144"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="hib-petal" cx="50%" cy="82%" r="85%">
          <stop offset="0%" stopColor="#fde2d3" />
          <stop offset="48%" stopColor="#f4845f" />
          <stop offset="100%" stopColor="#e26079" />
        </radialGradient>
      </defs>
      <g>
        {PETAL_ANGLES.map((a) => (
          <path
            key={a}
            transform={`rotate(${a})`}
            d="M0,3 C -21,-5 -31,-33 -15,-55 C -8,-64 8,-64 15,-55 C 31,-33 21,-5 0,3 Z"
            fill="url(#hib-petal)"
            stroke="#d9536c"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        ))}
        {PETAL_ANGLES.map((a) => (
          <path
            key={`vein-${a}`}
            transform={`rotate(${a})`}
            d="M0,-2 C -2,-20 -2,-38 0,-52"
            fill="none"
            stroke="#d9536c"
            strokeOpacity="0.32"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        ))}
        {/* golden eye */}
        <circle r="10" fill="#f1a93f" />
        <circle r="10" fill="#d9536c" fillOpacity="0.18" />
        {/* stamen column curling forward, tipped with pollen */}
        <path
          d="M0,0 C 8,-3 16,1 26,-7"
          fill="none"
          stroke="#f1a93f"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {[
          [27, -8],
          [22, -3],
          [29, -2],
          [20, -10],
          [31, -5],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.4" fill="#f7cf63" />
        ))}
      </g>
    </svg>
  );
}

const LEAF = "M0,0 C -11,-11 -11,-31 0,-44 C 11,-31 11,-11 0,0 Z";

/* A slender botanical sprig — a stem lined with almond leaves. */
export function LeafSprig({ className, style }: SvgProps) {
  const leaves: { x: number; y: number; rot: number; scale: number }[] = [
    { x: 0, y: -64, rot: 0, scale: 0.9 },
    { x: 0, y: -44, rot: -38, scale: 1 },
    { x: 0, y: -44, rot: 38, scale: 1 },
    { x: 0, y: -22, rot: -50, scale: 1.05 },
    { x: 0, y: -22, rot: 50, scale: 1.05 },
    { x: 0, y: 0, rot: -58, scale: 1.05 },
    { x: 0, y: 0, rot: 58, scale: 1.05 },
  ];
  return (
    <svg
      viewBox="-46 -78 92 90"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="leaf-grad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#6f8c5e" />
          <stop offset="100%" stopColor="#a6c293" />
        </linearGradient>
      </defs>
      <path
        d="M0,8 C 0,-20 0,-46 0,-72"
        fill="none"
        stroke="#6f8c5e"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x},${l.y}) rotate(${l.rot}) scale(${l.scale})`}>
          <path d={LEAF} fill="url(#leaf-grad)" />
          <path
            d="M0,-2 L0,-40"
            fill="none"
            stroke="#5d7a4d"
            strokeOpacity="0.5"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

/* A single curved leaf for filling small gaps. */
export function Leaf({ className, style }: SvgProps) {
  return (
    <svg
      viewBox="-30 -52 60 60"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="leaf-solo" x1="0" y1="1" x2="0.4" y2="0">
          <stop offset="0%" stopColor="#7c9869" />
          <stop offset="100%" stopColor="#b2cc9f" />
        </linearGradient>
      </defs>
      <path
        d="M0,4 C -16,-8 -18,-34 -2,-48 C 16,-36 16,-10 0,4 Z"
        fill="url(#leaf-solo)"
      />
      <path
        d="M-1,0 C -4,-16 -3,-32 -2,-44"
        fill="none"
        stroke="#5d7a4d"
        strokeOpacity="0.5"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

type FieldItem = {
  kind: "hibiscus" | "sprig" | "leaf";
  style: CSSProperties;
};

/* Lightly scattered decorations behind and around the card. Kept deliberately
   sparse and low-contrast — atmosphere, not clutter. */
export function BotanicalField() {
  const items: FieldItem[] = [
    { kind: "sprig", style: { top: "-2%", left: "4%", width: "120px", opacity: 0.5, ["--rot" as string]: "-18deg", ["--dur" as string]: "9s" } },
    { kind: "hibiscus", style: { top: "6%", right: "5%", width: "108px", opacity: 0.92, ["--rot" as string]: "16deg", ["--dur" as string]: "8s", ["--delay" as string]: "-2s" } },
    { kind: "leaf", style: { top: "30%", left: "1%", width: "58px", opacity: 0.45, ["--rot" as string]: "-30deg", ["--dur" as string]: "10s", ["--delay" as string]: "-4s" } },
    { kind: "hibiscus", style: { bottom: "8%", left: "3%", width: "92px", opacity: 0.85, ["--rot" as string]: "-12deg", ["--dur" as string]: "9.5s", ["--delay" as string]: "-1s" } },
    { kind: "sprig", style: { bottom: "-1%", right: "6%", width: "128px", opacity: 0.5, ["--rot" as string]: "22deg", ["--dur" as string]: "8.5s", ["--delay" as string]: "-3s" } },
    { kind: "leaf", style: { top: "62%", right: "2%", width: "62px", opacity: 0.4, ["--rot" as string]: "26deg", ["--dur" as string]: "11s", ["--delay" as string]: "-5s" } },
  ];

  return (
    <div className="botanical-field" aria-hidden="true">
      {items.map((item, i) => (
        <span key={i} className="botanical float" style={item.style}>
          {item.kind === "hibiscus" && <Hibiscus />}
          {item.kind === "sprig" && <LeafSprig />}
          {item.kind === "leaf" && <Leaf />}
        </span>
      ))}
    </div>
  );
}
