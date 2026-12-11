# Design System · SoftSolutions

Tudo nasce em tokens (`src/index.css`) e é exposto ao Tailwind em `tailwind.config.ts`.

## Cores (HSL, variáveis CSS)
- Superfícies: `background`, `card`, `muted`, `border`, `input`
- Texto: `foreground`, `muted-foreground`
- Marca: `primary` (acento em texto/links), `cta` (botão principal), `glow` (luz ambiente e linhas de conexão)
- Semânticas: `success`, `warning`, `destructive`
- Tema escuro é o padrão (`.dark`); o claro usa os mesmos nomes em `:root`.

## Tipografia
- Texto: Geist Variable. Rótulos técnicos e números: Geist Mono Variable (self-hosted via `@fontsource-variable`).
- Escala: `text-display` (H1), `text-h2`, `text-h3`, `text-lead`; rótulo `.eyebrow`.

## Forma, elevação e movimento
- Raio base `--radius` (0.75rem); `rounded-lg/xl/2xl`.
- Sombras: `shadow-sm/md/lg` (tokens `--shadow-*`).
- Easing `ease-out-expo`; durações `--dur-fast/base/slow`. Toda animação respeita `prefers-reduced-motion`.

## Componentes reutilizáveis
- Classes: `.section`, `.eyebrow`, `.btn`, `.btn-primary`, `.btn-secondary`, `.surface`, `.surface-hover`, `.text-gradient`, `.bg-grid`, `.ambient`, `.edge-light`.
- React: `Reveal` (entrada ao rolar), `SectionHeading`, `Logo`, `SolutionVisual`, `HeroDiagram`.

## Layout
- Container centralizado, máx. 1240px; padding 1.25rem (mobile) / 2rem (md+).
- Breakpoints Tailwind padrão (sm 640, md 768, lg 1024, xl 1280, 2xl 1536).
