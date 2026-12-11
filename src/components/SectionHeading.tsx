import Reveal from "@/components/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  id?: string;
}

/** Cabeçalho padrão das seções: título à esquerda, apoio à direita em telas largas. */
const SectionHeading = ({ eyebrow, title, subtitle, id }: SectionHeadingProps) => (
  <Reveal className="mb-8 grid gap-3 md:mb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-12">
    <div>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 id={id} className="text-h2 text-foreground">{title}</h2>
    </div>
    {subtitle && <p className="max-w-md text-base text-muted-foreground lg:justify-self-end">{subtitle}</p>}
  </Reveal>
);

export default SectionHeading;
