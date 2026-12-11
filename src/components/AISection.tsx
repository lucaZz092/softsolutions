import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { AI_CAPABILITIES } from "@/lib/content";
import { scrollToId } from "@/lib/siteConfig";

const AISection = () => (
  <section id="ai" className="section overflow-hidden" aria-labelledby="ai-title">
    <div className="container">
      <div className="surface relative overflow-hidden p-6 sm:p-8 lg:p-12">
        <div className="edge-light absolute inset-x-0 top-0 h-px" aria-hidden="true" />
        <div className="ambient pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] opacity-60" aria-hidden="true" />

        <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4">Inteligência artificial e automação</p>
            <h2 id="ai-title" className="text-h2 text-foreground">
              IA aplicada a processos reais, não a promessas.
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              Integramos modelos de IA ao software e aos fluxos da sua empresa para reduzir trabalho manual e acelerar decisões.
            </p>
            <button onClick={() => scrollToId("contact")} className="btn-secondary mt-8">
              Conversar sobre IA
              <ArrowRight className="arrow" />
            </button>
          </Reveal>

          <ol className="grid grid-cols-2 gap-x-6 sm:gap-x-10">
            {AI_CAPABILITIES.map((c, i) => (
              <li key={c.title}>
                <Reveal delay={i * 60}>
                  <div className="border-t border-border py-4">
                    <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-base font-semibold text-foreground">{c.title}</h3>
                    <p className="mt-1 hidden text-sm text-muted-foreground sm:block">{c.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  </section>
);

export default AISection;
