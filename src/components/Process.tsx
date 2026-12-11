import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { PROCESS_STEPS } from "@/lib/content";

const Process = () => {
  const [value, setValue] = useState("0");
  const index = Number(value);
  const progress = (index / (PROCESS_STEPS.length - 1)) * 100;

  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading
          id="process-title"
          eyebrow="Processo"
          title="Como uma ideia vira produto."
          subtitle="Seis etapas claras, com validação a cada fase. Selecione uma etapa para ver os detalhes."
        />

        <Reveal>
          <Tabs value={value} onValueChange={setValue}>
            {/* Trilho de etapas */}
            <div className="relative">
              <div className="absolute inset-x-[8.33%] top-[22px] h-px bg-border" aria-hidden="true" />
              <div
                className="absolute left-[8.33%] top-[22px] h-px bg-primary transition-all duration-500 ease-out-expo"
                style={{ width: `${progress * 0.8334}%` }}
                aria-hidden="true"
              />
              <TabsList className="relative grid h-auto w-full grid-cols-6 gap-0 bg-transparent p-0">
                {PROCESS_STEPS.map((s, i) => (
                  <TabsTrigger
                    key={s.title}
                    value={String(i)}
                    aria-label={`Etapa ${i + 1}: ${s.title}`}
                    className="group flex-col gap-3 whitespace-normal bg-transparent px-1 py-0 shadow-none data-[state=active]:bg-transparent data-[state=active]:shadow-none"
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full border font-mono text-xs transition-all duration-300 ${
                        i <= index
                          ? "border-primary bg-background text-primary"
                          : "border-border bg-background text-muted-foreground"
                      } ${i === index ? "ring-4 ring-primary/20" : ""}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`hidden text-center text-xs leading-tight md:block ${
                        i === index ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {s.title}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {PROCESS_STEPS.map((s, i) => (
              <TabsContent key={s.title} value={String(i)} className="mt-8">
                <div className="surface grid gap-6 p-6 md:grid-cols-[1.2fr_1fr] md:gap-10 md:p-8">
                  <div>
                    <p className="font-mono text-xs text-primary">Etapa {String(i + 1).padStart(2, "0")} de 06</p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{s.title}</h3>
                    <p className="mt-3 max-w-md text-muted-foreground">{s.summary}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Você recebe</p>
                    <ul className="mt-3 space-y-2.5">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-3 border-b border-border pb-2.5 text-sm text-foreground last:border-0">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
};

export default Process;
