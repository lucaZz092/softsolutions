import { ExternalLink } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { CASES } from "@/lib/content";

const Projects = () => (
  <section id="projects" className="section" aria-labelledby="projects-title">
    <div className="container">
      <SectionHeading
        id="projects-title"
        eyebrow="Projetos"
        title="Produtos que já estão no ar."
        subtitle="Alguns dos projetos que desenvolvemos, com o que foi entregue e as tecnologias usadas."
      />

      <Reveal>
        <Tabs defaultValue={CASES[0].id} className="space-y-6">
          <TabsList className="-mx-5 flex h-auto w-auto justify-start gap-2 overflow-x-auto rounded-none bg-transparent px-5 p-0 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
            {CASES.map((c, i) => (
              <TabsTrigger
                key={c.id}
                value={c.id}
                className="h-auto shrink-0 flex-col items-start justify-start md:h-full gap-1 whitespace-normal rounded-xl border border-border bg-transparent px-4 py-3 text-left text-muted-foreground transition-all hover:text-foreground data-[state=active]:border-primary/60 data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-none"
              >
                <span className="font-mono text-[11px] text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm font-medium leading-tight">{c.name}</span>
                <span className="hidden text-xs font-normal text-muted-foreground md:block">{c.category}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {CASES.map((c) => (
            <TabsContent key={c.id} value={c.id} className="mt-0 min-w-0 focus-visible:ring-offset-4">
              <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
                {/* Moldura de navegador */}
                <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                  <div className="flex items-center gap-1.5 border-b border-border bg-muted/60 px-4 py-2.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                    <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  </div>
                  <img
                    src={c.image}
                    alt={`Prévia do projeto ${c.name}`}
                    width={1400}
                    height={697}
                    loading="lazy"
                    decoding="async"
                    className="block h-auto w-full"
                  />
                </figure>

                <div className="flex flex-col">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">{c.category}</p>
                  <h3 className="mt-2 text-h3 text-foreground">{c.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{c.summary}</p>

                  {c.problem && (
                    <p className="mt-4 text-sm"><span className="text-foreground">Desafio. </span><span className="text-muted-foreground">{c.problem}</span></p>
                  )}

                  <h4 className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">O que entregamos</h4>
                  <ul className="mt-2 space-y-2 text-sm text-foreground/90">
                    {c.scope.map((s) => (
                      <li key={s} className="flex gap-2.5">
                        <span className="mt-2 h-px w-3 shrink-0 bg-primary" aria-hidden="true" />
                        {s}
                      </li>
                    ))}
                  </ul>

                  {c.result && (
                    <p className="mt-4 text-sm"><span className="text-foreground">Resultado. </span><span className="text-muted-foreground">{c.result}</span></p>
                  )}

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {c.tech.map((t) => (
                      <li key={t} className="rounded-md border border-border px-2 py-1 font-mono text-[11px] text-muted-foreground">{t}</li>
                    ))}
                  </ul>

                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="btn-secondary mt-6 self-start">
                      Ver projeto <ExternalLink />
                    </a>
                  )}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </div>
  </section>
);

export default Projects;
