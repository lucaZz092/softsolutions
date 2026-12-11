import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  useEffect(() => {
    console.error("404: rota inexistente:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative max-w-md text-center">
        <p className="font-mono text-sm text-primary">erro 404</p>
        <h1 className="mt-3 text-h2 text-foreground">Página não encontrada.</h1>
        <p className="mt-3 text-muted-foreground">O endereço que você tentou acessar não existe ou foi movido.</p>
        <a href="/" className="btn-primary mt-8">
          <ArrowLeft /> Voltar para o início
        </a>
      </div>
    </main>
  );
};

export default NotFound;
