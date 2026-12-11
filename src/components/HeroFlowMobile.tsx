/** Versão vertical e legível do diagrama do hero, usada em telas pequenas. */
const Row = ({ items, strong }: { items: string[]; strong?: boolean }) => (
  <ul className="flex flex-wrap justify-center gap-2">
    {items.map((i) => (
      <li
        key={i}
        className={`rounded-lg border px-3 py-1.5 font-mono text-xs ${
          strong ? "border-glow/40 text-foreground" : "border-border text-muted-foreground"
        }`}
      >
        {i}
      </li>
    ))}
  </ul>
);

const Connector = () => (
  <div className="mx-auto h-7 w-px" aria-hidden="true" style={{ backgroundImage: "linear-gradient(hsl(var(--glow) / .8) 50%, transparent 50%)", backgroundSize: "1px 8px" }} />
);

const HeroFlowMobile = () => (
  <div role="img" aria-label="Fluxo: sistemas legados, planilhas e aplicativos alimentam o núcleo da SoftSolutions (API, automação e IA), que gera dashboards, aplicativo mobile e alertas.">
    <Row items={["ERP e legados", "Planilhas", "Apps e APIs"]} />
    <Connector />
    <div className="rounded-2xl border border-glow/50 bg-card p-4 text-center">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary">Núcleo</p>
      <div className="grid grid-cols-3 gap-2">
        {["API", "Automação", "IA"].map((t) => (
          <span key={t} className="rounded-lg border border-border bg-muted py-2 text-sm font-medium text-foreground">{t}</span>
        ))}
      </div>
    </div>
    <Connector />
    <Row items={["Dashboards", "App mobile", "Alertas"]} strong />
  </div>
);

export default HeroFlowMobile;
