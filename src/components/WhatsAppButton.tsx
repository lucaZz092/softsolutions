import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

/** Atalho flutuante. Aparece após a primeira dobra e fica à esquerda para não cobrir o chat (Tidio). */
const WhatsAppButton = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside aria-label="Atalho de contato">
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      tabIndex={visible ? 0 : -1}
      className={cn(
        "safe-area-fab fixed z-40 flex h-12 items-center gap-2 rounded-full bg-[#0b7a3b] px-3.5 text-white shadow-lg transition-all duration-300 ease-out-expo hover:scale-105 sm:px-4",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden text-sm font-medium sm:inline">WhatsApp</span>
    </a>
    </aside>
  );
};

export default WhatsAppButton;
