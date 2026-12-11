/**
 * Diagrama autoral do hero: sistemas dispersos entram no núcleo (API + automação + IA)
 * e saem como decisões e produtos. Decorativo, com descrição textual para leitores de tela.
 */

const SOURCES = [
  { y: 64, label: "ERP e legados" },
  { y: 188, label: "Planilhas" },
  { y: 312, label: "Apps e APIs" },
];
const OUTPUTS = [
  { y: 64, label: "Dashboards" },
  { y: 188, label: "App mobile" },
  { y: 312, label: "Alertas" },
];

const left = (y: number) => `M 150 ${y + 22} C 190 ${y + 22}, 180 208, 214 208`;
const right = (y: number) => `M 366 208 C 400 208, 390 ${y + 22}, 430 ${y + 22}`;

const node = {
  fill: "hsl(var(--card))",
  stroke: "hsl(var(--border))",
} as const;

const HeroDiagram = () => (
  <svg
    viewBox="0 0 580 420"
    role="img"
    aria-label="Diagrama: sistemas legados, planilhas e aplicativos se conectam ao núcleo da SoftSolutions, composto por API, automação e inteligência artificial, e geram dashboards, aplicativo mobile e alertas."
    className="h-auto w-full"
  >
    {/* Conexões */}
    {[...SOURCES.map((s) => left(s.y)), ...OUTPUTS.map((o) => right(o.y))].map((d, i) => (
      <g key={d}>
        <path d={d} fill="none" stroke="hsl(var(--glow) / 0.15)" strokeWidth="1.5" />
        <path d={d} fill="none" stroke="hsl(var(--glow) / 0.7)" strokeWidth="1.5" className="flow-line" />
        <circle
          r="3.5"
          fill="hsl(var(--glow))"
          className="packet"
          style={{ offsetPath: `path("${d}")`, animationDelay: `${(i % 3) * 0.9 + (i > 2 ? 1.6 : 0)}s` }}
        />
      </g>
    ))}

    {/* Origens */}
    {SOURCES.map((s) => (
      <g key={s.label}>
        <rect x="8" y={s.y} width="142" height="44" rx="10" {...node} />
        <circle cx="26" cy={s.y + 22} r="3" fill="hsl(var(--muted-foreground))" />
        <text x="38" y={s.y + 27} fontSize="13.5" fill="hsl(var(--muted-foreground))" fontFamily="Geist Mono Variable, monospace">
          {s.label}
        </text>
      </g>
    ))}

    {/* Núcleo */}
    <g>
      <rect x="214" y="104" width="152" height="208" rx="18" fill="hsl(var(--card))" stroke="hsl(var(--glow) / 0.55)" />
      <rect x="214" y="104" width="152" height="2" fill="hsl(var(--glow) / 0.8)" opacity="0.7" />
      <text x="290" y="136" textAnchor="middle" fontSize="11" letterSpacing="1.8" fill="hsl(var(--primary))" fontFamily="Geist Mono Variable, monospace">
        NÚCLEO
      </text>
      {["API", "Automação", "IA"].map((t, i) => (
        <g key={t}>
          <rect x="230" y={152 + i * 50} width="120" height="38" rx="9" fill="hsl(var(--muted))" stroke="hsl(var(--border))" />
          <text x="290" y={176 + i * 50} textAnchor="middle" fontSize="15" fontWeight="500" fill="hsl(var(--foreground))" fontFamily="Geist Variable, sans-serif">
            {t}
          </text>
        </g>
      ))}
      <circle cx="290" cy="208" r="6" fill="none" stroke="hsl(var(--glow))" className="pulse-ring" />
    </g>

    {/* Saídas */}
    {OUTPUTS.map((o) => (
      <g key={o.label}>
        <rect x="430" y={o.y} width="142" height="44" rx="10" {...node} stroke="hsl(var(--glow) / 0.4)" />
        <circle cx="448" cy={o.y + 22} r="3" fill="hsl(var(--glow))" />
        <text x="460" y={o.y + 27} fontSize="13.5" fill="hsl(var(--foreground))" fontFamily="Geist Mono Variable, monospace">
          {o.label}
        </text>
      </g>
    ))}

    {/* Legenda */}
    <text x="8" y="392" fontSize="11" letterSpacing="1.6" fill="hsl(var(--muted-foreground))" fontFamily="Geist Mono Variable, monospace">
      DADOS DISPERSOS  →  REGRAS DE NEGÓCIO  →  DECISÕES
    </text>
  </svg>
);

export default HeroDiagram;
