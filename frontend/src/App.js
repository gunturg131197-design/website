import { useEffect } from "react";
import Lenis from "lenis";
import "@/App.css";
import { Toaster } from "sonner";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import EditorialMarquee from "@/components/landing/EditorialMarquee";
import Services from "@/components/landing/Services";
import Fleet from "@/components/landing/Fleet";
import Experience from "@/components/landing/Experience";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import WhatsAppFloat from "@/components/landing/WhatsAppFloat";

function App() {
  useEffect(() => {
    document.title = "PT. Trirara Tunggal Putra — Sewa Alat Berat, Logistik & Pengadaan";
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    window.__lenis = lenis;
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  return (
    <div className="bg-[#050505] text-white min-h-screen" data-testid="app-root">
      <div className="noise-overlay" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <EditorialMarquee />
        <Services />
        <Fleet />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Toaster theme="dark" position="bottom-center" />
    </div>
  );
}

export default App;
