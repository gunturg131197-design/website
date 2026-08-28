import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { WA_LINK } from "@/constants/site";

const LINKS = [
  { id: "layanan", label: "Layanan" },
  { id: "armada", label: "Armada" },
  { id: "pengalaman", label: "Pengalaman" },
  { id: "kontak", label: "Kontak" },
];

export const scrollToId = (id) => {
  if (window.__lenis) window.__lenis.scrollTo(`#${id}`, { offset: -72 });
  else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "bg-black/70 backdrop-blur-xl border-white/10" : "bg-black/20 backdrop-blur-md border-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-[72px] flex items-center justify-between">
        <button
          onClick={() => window.__lenis?.scrollTo(0)}
          className="flex items-center gap-3 group"
          data-testid="nav-logo"
          aria-label="Trirara Tunggal Putra - kembali ke atas"
        >
          <span className="w-9 h-9 bg-[#ff5a00] flex items-center justify-center font-condensed font-black text-black text-lg leading-none">
            TTP
          </span>
          <span className="font-condensed font-bold uppercase tracking-wide text-lg leading-none text-left">
            Trirara
            <span className="block text-[11px] tracking-[0.3em] text-zinc-400 font-medium">Tunggal Putra</span>
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi utama">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollToId(l.id)}
              className="font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400 hover:text-[#ff5a00] transition-colors duration-200"
              data-testid={`nav-link-${l.id}`}
            >
              {l.label}
            </button>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#ff5a00] hover:bg-[#e04f00] text-black font-condensed font-bold uppercase tracking-wider text-sm px-5 py-2.5 transition-colors duration-200"
            data-testid="nav-whatsapp-cta"
          >
            <MessageCircle size={16} strokeWidth={2.5} />
            Hubungi Kami
          </a>
        </nav>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Buka menu"
          data-testid="nav-mobile-toggle"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10 px-6 py-6 flex flex-col gap-5" data-testid="nav-mobile-menu">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => { setOpen(false); scrollToId(l.id); }}
              className="text-left font-condensed font-bold uppercase text-2xl text-zinc-200 hover:text-[#ff5a00] transition-colors"
              data-testid={`nav-mobile-link-${l.id}`}
            >
              {l.label}
            </button>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-[#ff5a00] text-black font-condensed font-bold uppercase tracking-wider px-5 py-3"
            data-testid="nav-mobile-whatsapp-cta"
          >
            <MessageCircle size={18} />
            Hubungi Kami
          </a>
        </div>
      )}
    </motion.header>
  );
}
