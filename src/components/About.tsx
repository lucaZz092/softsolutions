import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { PRINCIPLES } from "@/lib/content";

const About = () => (
  <section id="about" className="section" aria-labelledby="about-title">
    <div className="container">
      <SectionHeading
        id="about-title"
        eyebrow="Sobre a SoftSolutions"
        title="Uma parceira técnica para a transformação digital do seu negócio."
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="space-y-5 text-muted-foreground">
          <p className="text-lead text-foreground/90">
            Somos uma empresa de tecnologia focada em software sob medida. Antes da primeira linha de código,
            entendemos o seu negócio.
          </p>
          <p>
            Trabalhamos lado a lado com cada cliente, da descoberta à evolução do produto, para que a tecnologia
            resolva problemas reais da operação.
          </p>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            <div className="bg-card p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">Missão</dt>
              <dd className="mt-2 text-sm">Democratizar o acesso à tecnologia de qualidade, com soluções personalizadas que impulsionam o crescimento dos clientes.</dd>
            </div>
            <div className="bg-card p-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">Visão</dt>
              <dd className="mt-2 text-sm">Ser referência em soluções de software inovadoras, contribuindo para a transformação digital das empresas.</dd>
            </div>
          </dl>
        </Reveal>

        <ul className="grid grid-cols-2 gap-x-6">
          {PRINCIPLES.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 70}>
                <div className="border-t border-border py-5">
                  <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-h3 text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default About;
