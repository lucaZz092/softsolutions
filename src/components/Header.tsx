import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";
import { NAV_ITEMS, scrollToId } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Marca no menu a seção visível
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["home", ...NAV_ITEMS.map((i) => i.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Menu mobile: Esc fecha e a página não rola por baixo
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ease-out-expo",
        scrolled || open
          ? "border-border bg-background/80 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <button onClick={() => go("home")} aria-label="SoftSolutions, ir para o início" className="rounded-lg">
          <Logo />
        </button>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => go(id)}
              aria-current={active === id ? "true" : undefined}
              className={cn(
                "group relative rounded-md px-3 py-2 text-sm transition-colors",
                active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
              <span
                className={cn(
                  "absolute inset-x-3 -bottom-px h-px origin-left bg-primary transition-transform duration-300 ease-out-expo",
                  active === id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                )}
              />
            </button>
          ))}
          <ThemeToggle />
          <button onClick={() => go("contact")} className="btn-primary ml-2 !min-h-10 !px-4">
            Iniciar um projeto
            <ArrowUpRight className="arrow" />
          </button>
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-foreground hover:bg-accent"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-background md:hidden">
          <div className="container pb-8 pt-2">
          <nav aria-label="Navegação mobile" className="flex flex-col">
            {NAV_ITEMS.map(({ id, label }, i) => (
              <button
                key={id}
                onClick={() => go(id)}
                aria-current={active === id ? "true" : undefined}
                className="flex min-h-14 items-center justify-between border-b border-border text-left text-lg font-medium text-foreground"
              >
                <span>{label}</span>
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              </button>
            ))}
          </nav>
          <button onClick={() => go("contact")} className="btn-primary mt-6 w-full">
            Iniciar um projeto
            <ArrowUpRight className="arrow" />
          </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
