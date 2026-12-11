import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { TECH_GROUPS } from "@/lib/content";

const Technologies = () => (
  <section id="technologies" className="section" aria-labelledby="tech-title">
    <div className="container">
      <SectionHeading
        id="tech-title"
        eyebrow="Tecnologias"
        title="A stack certa para cada problema."
        subtitle="Escolhemos as ferramentas pelo que o projeto exige, não pela moda."
      />
      <Reveal>
        <dl className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-3 lg:grid-cols-6 lg:gap-x-6">
          {TECH_GROUPS.map((g) => (
            <div key={g.title} className="border-t border-border pt-4">
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-primary">{g.title}</dt>
              <dd className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:items-start lg:gap-1.5">
                {g.items.map((item) => (
                  <span key={item} className="rounded-lg border border-border bg-card/60 px-2.5 py-1 text-[13px] sm:px-3 sm:py-1.5 sm:text-sm text-foreground">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
);

export default Technologies;
