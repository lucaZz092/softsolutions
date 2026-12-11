import { Github, Linkedin, MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import { NAV_ITEMS, SITE, scrollToId, whatsappLink } from "@/lib/siteConfig";
import { SOLUTIONS } from "@/lib/content";

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground";
const iconLink = "flex h-11 w-11 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground";

const Footer = () => (
  <footer className="border-t border-border">
    <div className="container grid grid-cols-2 gap-x-6 gap-y-9 py-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-12">
      <div className="col-span-2 lg:col-span-1">
        <Logo />
        <p className="mt-4 max-w-xs text-sm text-muted-foreground">
          Engenharia de software sob medida para empresas que querem ir além.
        </p>
        <div className="mt-5 flex gap-2">
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}><Linkedin className="h-4 w-4" /></a>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}><Github className="h-4 w-4" /></a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={iconLink}><MessageCircle className="h-4 w-4" /></a>
        </div>
      </div>

      <nav aria-label="Rodapé: navegação">
        <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">Navegação</h2>
        <ul className="mt-4 space-y-2.5">
          {[...NAV_ITEMS, { id: "faq", label: "Dúvidas" }].map(({ id, label }) => (
            <li key={id}><button onClick={() => scrollToId(id)} className={linkClass}>{label}</button></li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Rodapé: soluções">
        <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">Soluções</h2>
        <ul className="mt-4 space-y-2.5">
          {SOLUTIONS.map((s) => (
            <li key={s.id}><button onClick={() => scrollToId("solutions")} className={linkClass}>{s.title}</button></li>
          ))}
        </ul>
      </nav>

      <div className="col-span-2 lg:col-span-1">
        <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-foreground">Contato</h2>
        <ul className="mt-4 space-y-2.5">
          <li><a href={`mailto:${SITE.email}`} className={`${linkClass} break-all`}>{SITE.email}</a></li>
          <li><a href={`tel:+${SITE.phoneDigits}`} className={linkClass}>{SITE.phoneDisplay}</a></li>
          <li className="text-sm text-muted-foreground">{SITE.city}</li>
          <li className="text-sm text-muted-foreground">{SITE.hours}</li>
        </ul>
      </div>
    </div>

    <div className="border-t border-border">
      <div className="container flex flex-col gap-1 py-5 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE.legal.companyName}. Todos os direitos reservados.</p>
        {SITE.legal.cnpj && <p>CNPJ {SITE.legal.cnpj}</p>}
      </div>
    </div>
  </footer>
);

export default Footer;
