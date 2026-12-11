import SectionHeading from "@/components/SectionHeading";
import SolutionVisual from "@/components/SolutionVisual";
import Reveal from "@/components/Reveal";
import { SOLUTIONS, ALSO_OFFER } from "@/lib/content";
import { cn } from "@/lib/utils";

const Solutions = () => (
  <section id="solutions" className="section" aria-labelledby="solutions-title">
    <div className="container">
      <SectionHeading
        id="solutions-title"
        eyebrow="Soluções"
        title="Do problema ao sistema em produção."
        subtitle="Cada solução parte de um desafio real de negócio, não de uma lista de tecnologias."
      />

      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        {SOLUTIONS.map((s, i) => (
          <li key={s.id} className={cn("flex", s.span)}>
            <Reveal delay={(i % 3) * 80} className="flex w-full">
              <article className="surface surface-hover group flex w-full flex-col p-5">
                <div className="mb-4 hidden opacity-90 transition-opacity group-hover:opacity-100 md:block">
                  <SolutionVisual kind={s.id} />
                </div>
                <h3 className="text-h3 text-foreground">{s.title}</h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div>
                    <dt className="sr-only">Desafio</dt>
                    <dd className="text-muted-foreground">{s.challenge}</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Benefício</dt>
                    <dd className="text-foreground/90">{s.benefit}</dd>
                  </div>
                </dl>
                <ul className="mt-auto hidden flex-wrap gap-1.5 pt-4 sm:flex">
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-md border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm text-muted-foreground">
        Também atuamos com <span className="text-foreground">{ALSO_OFFER.join(", ")}</span>.
      </p>
    </div>
  </section>
);

export default Solutions;
