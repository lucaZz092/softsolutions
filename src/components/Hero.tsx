import { ArrowRight } from "lucide-react";
import HeroDiagram from "@/components/HeroDiagram";
import HeroFlowMobile from "@/components/HeroFlowMobile";
import { scrollToId } from "@/lib/siteConfig";

const CAPABILITIES = ["Sistemas web", "Apps mobile", "Automação", "Inteligência artificial", "Integrações", "Cloud", "Dados"];

const Hero = () => (
  <section id="home" className="relative overflow-hidden pb-12 pt-24 md:pb-16 lg:pt-28">
    {/* Atmosfera: grade técnica + luz ambiente */}
    <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
    <div
      className="ambient pointer-events-none absolute -right-40 -top-40 h-[640px] w-[640px] opacity-70"
      aria-hidden="true"
    />

    <div className="container relative">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <div>
          <p className="eyebrow mb-6">Software sob medida, IA e automação</p>
          <h1 className="text-display text-foreground">
            Engenharia de software para negócios que querem <span className="text-gradient">ir além.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lead text-muted-foreground">
            Criamos sistemas, aplicativos e automações sob medida, com integrações, cloud e inteligência artificial,
            para transformar a operação da sua empresa.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => scrollToId("contact")} className="btn-primary">
              Iniciar um projeto
              <ArrowRight className="arrow" />
            </button>
            <button onClick={() => scrollToId("solutions")} className="btn-secondary">
              Conhecer as soluções
            </button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Orçamento sem compromisso.</p>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <div className="surface relative overflow-hidden p-4 shadow-lg sm:p-6">
            <div className="edge-light absolute inset-x-0 top-0 h-px" aria-hidden="true" />
            <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <span>arquitetura / visão geral</span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
                operando
              </span>
            </div>
            <div className="hidden sm:block"><HeroDiagram /></div>
            <div className="sm:hidden"><HeroFlowMobile /></div>
          </div>
        </div>
      </div>

      <ul className="mt-12 hidden flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground sm:flex md:mt-16">
        {CAPABILITIES.map((c) => (
          <li key={c} className="flex items-center gap-6">
            {c}
            <span className="hidden text-border last:hidden md:inline" aria-hidden="true">/</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Hero;
