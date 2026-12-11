import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "@/components/Reveal";
import { FAQS } from "@/lib/content";
import { scrollToId } from "@/lib/siteConfig";

const FAQ = () => (
  <section id="faq" className="section" aria-labelledby="faq-title">
    <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <Reveal>
        <p className="eyebrow mb-4">Dúvidas</p>
        <h2 id="faq-title" className="text-h2 text-foreground">Perguntas frequentes.</h2>
        <p className="mt-4 text-muted-foreground">
          Não achou o que procurava?{" "}
          <button onClick={() => scrollToId("contact")} className="text-primary underline-offset-4 hover:underline">
            Fale com a gente
          </button>
          .
        </p>
      </Reveal>
      <Reveal delay={80}>
        <Accordion type="single" collapsible defaultValue="item-0">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="py-5 text-left text-base font-medium text-foreground hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);

export default FAQ;
