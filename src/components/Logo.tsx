import mark from "@/assets/logo-mark.webp";
import { cn } from "@/lib/utils";

/**
 * Logotipo: símbolo oficial sobre um "chip" claro (garante contraste em qualquer tema)
 * + nome em tipografia da marca.
 */
const Logo = ({ className }: { className?: string }) => (
  <span className={cn("inline-flex items-center gap-2.5", className)}>
    <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-white shadow-sm ring-1 ring-black/5">
      <img src={mark} alt="" width={24} height={24} className="h-6 w-6" />
    </span>
    <span className="text-[17px] font-semibold tracking-tight text-foreground">
      Soft<span className="text-primary">Solutions</span>
    </span>
  </span>
);

export default Logo;
