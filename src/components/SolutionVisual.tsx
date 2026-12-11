import type { VisualKind } from "@/lib/content";

const line = "hsl(var(--border))";
const hi = "hsl(var(--glow))";
const soft = "hsl(var(--muted))";

/** Miniaturas gráficas de cada solução (decorativas). */
const SolutionVisual = ({ kind }: { kind: VisualKind }) => {
  const common = { viewBox: "0 0 240 88", className: "h-[52px] w-auto", "aria-hidden": true, fill: "none" } as const;

  switch (kind) {
    case "custom":
      return (
        <svg {...common}>
          <rect x="1" y="6" width="74" height="34" rx="7" fill={soft} stroke={line} />
          <rect x="83" y="6" width="74" height="34" rx="7" fill={soft} stroke={hi} strokeOpacity=".7" />
          <rect x="165" y="6" width="74" height="34" rx="7" fill={soft} stroke={line} />
          <rect x="1" y="48" width="156" height="34" rx="7" fill={soft} stroke={line} />
          <rect x="165" y="48" width="74" height="34" rx="7" fill={soft} stroke={line} />
          <path d="M12 23h30M94 23h36M176 23h24M12 65h80M176 65h30" stroke={line} strokeWidth="2" strokeLinecap="round" />
          <circle cx="146" cy="23" r="3" fill={hi} />
        </svg>
      );
    case "mobile":
      return (
        <svg {...common}>
          <rect x="84" y="2" width="44" height="84" rx="9" fill={soft} stroke={line} />
          <rect x="91" y="12" width="30" height="14" rx="4" stroke={hi} strokeOpacity=".7" />
          <path d="M91 36h30M91 46h22M91 56h26" stroke={line} strokeWidth="2" strokeLinecap="round" />
          <path d="M140 30h28M140 44h40M140 58h20" stroke={line} strokeWidth="2" strokeLinecap="round" strokeDasharray="1 6" />
        </svg>
      );
    case "ai":
      return (
        <svg {...common}>
          {[[30, 24, 90, 44], [30, 64, 90, 44], [90, 44, 150, 24], [90, 44, 150, 64], [150, 24, 208, 44], [150, 64, 208, 44]].map(([a, b, c, d]) => (
            <line key={`${a}${b}${c}${d}`} x1={a} y1={b} x2={c} y2={d} stroke={line} />
          ))}
          {[[30, 24], [30, 64], [150, 24], [150, 64]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill={soft} stroke={line} />)}
          <circle cx="90" cy="44" r="8" fill={soft} stroke={hi} />
          <circle cx="208" cy="44" r="6" fill={hi} />
        </svg>
      );
    case "automation":
      return (
        <svg {...common}>
          <circle cx="26" cy="44" r="15" fill={soft} stroke={line} />
          <rect x="92" y="29" width="30" height="30" rx="7" fill={soft} stroke={hi} strokeOpacity=".7" />
          <circle cx="206" cy="44" r="15" fill={soft} stroke={line} />
          <path d="M44 44h44M126 44h62" stroke={hi} strokeOpacity=".7" strokeDasharray="3 5" />
          <path d="M199 44l5 5 9-10" stroke={hi} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "api":
      return (
        <svg {...common}>
          <rect x="6" y="20" width="62" height="48" rx="9" fill={soft} stroke={line} />
          <rect x="172" y="20" width="62" height="48" rx="9" fill={soft} stroke={line} />
          <path d="M76 36h88M164 36l-6-5M164 36l-6 5" stroke={hi} strokeLinecap="round" />
          <path d="M164 52H76M76 52l6-5M76 52l6 5" stroke={line} strokeLinecap="round" />
          <path d="M18 36h30M18 50h20M184 36h30M184 50h20" stroke={line} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          <rect x="52" y="6" width="136" height="20" rx="7" fill={soft} stroke={hi} strokeOpacity=".7" />
          <rect x="32" y="34" width="176" height="20" rx="7" fill={soft} stroke={line} />
          <rect x="12" y="62" width="216" height="20" rx="7" fill={soft} stroke={line} />
          <circle cx="68" cy="16" r="3" fill={hi} />
          <circle cx="50" cy="44" r="3" fill={line} />
          <circle cx="30" cy="72" r="3" fill={line} />
        </svg>
      );
    case "data":
      return (
        <svg {...common}>
          {[10, 26, 18, 38, 30, 54, 46].map((h, i) => (
            <rect key={i} x={10 + i * 32} y={80 - h} width="20" height={h} rx="4" fill={soft} stroke={i === 5 ? hi : line} strokeOpacity={i === 5 ? 0.8 : 1} />
          ))}
          <path d="M20 66L52 52L84 60L116 40L148 48L180 22L212 28" stroke={hi} strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
  }
};

export default SolutionVisual;
