import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Solutions from "@/components/Solutions";
import AISection from "@/components/AISection";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import Technologies from "@/components/Technologies";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => (
  <div className="min-h-screen">
    <a
      href="#solutions"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-cta focus:px-4 focus:py-2 focus:text-cta-foreground"
    >
      Pular para o conteúdo
    </a>
    <Header />
    <main>
      <Hero />
      <Solutions />
      <AISection />
      <Projects />
      <Process />
      <Technologies />
      <About />
      <FAQ />
      <Contact />
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
);

export default Index;
