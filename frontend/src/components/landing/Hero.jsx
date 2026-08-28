import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { EASE } from "./Reveal";
import { scrollToId } from "./Navbar";
import { IMAGES, WA_LINK } from "@/constants/site";

const LINES = ["MEMBANGUN", "KEKUATAN.", "MENGGERAKKAN", "INDUSTRI."];

const STATS = [
  { value: "120+", label: "Unit Armada" },
  { value: "15+", label: "Proyek Tambang" },
  { value: "24/7", label: "Dukungan Operasional" },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 900], [0, 220]);
  const bgScale = useTransform(scrollY, [0, 900], [1.08, 1.28]);
  const fade = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden" data-testid="hero-section">
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <img src={IMAGES.hero} alt="Situs tambang dengan ekskavator" className="w-full h-full object-cover img-spotlight" />
      </motion.div>
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-black/40" />

      <motion.div style={{ opacity: fade }} className="relative z-10 max-w-[1400px] mx-auto w-full px-6 md:px-12 pt-40 pb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          className="font-mono-tech text-xs md:text-sm uppercase tracking-[0.35em] text-[#ff5a00] mb-6"
          data-testid="hero-overline"
        >
          PT. Trirara Tunggal Putra — Heavy Equipment Solutions
        </motion.p>

        <h1 className="font-condensed font-black uppercase leading-[0.88] tracking-tight text-[16vw] md:text-[9.5vw] lg:text-[8.2vw]">
          {LINES.map((line, i) => (
            <span key={line + i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
              <motion.span
                className={`block ${i % 2 === 1 ? "text-outline-orange md:pl-[8vw]" : ""}`}
                initial={{ y: "115%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: EASE }}
                data-testid={`hero-line-${i}`}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
            className="max-w-md text-zinc-300 text-base leading-relaxed"
            data-testid="hero-description"
          >
            Sewa alat berat, logistik pengiriman lintas pulau, dan pengadaan unit — satu mitra terpercaya untuk
            operasional tambang dan konstruksi skala besar di seluruh Indonesia.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: EASE }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => scrollToId("kontak")}
              className="group flex items-center gap-2 bg-[#ff5a00] hover:bg-[#e04f00] text-black font-condensed font-bold uppercase tracking-wider text-base px-8 py-4 transition-colors duration-200"
              data-testid="hero-quote-cta"
            >
              Minta Penawaran
              <ArrowDownRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
            </button>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-white/25 hover:border-[#ff5a00] hover:text-[#ff5a00] text-white font-condensed font-bold uppercase tracking-wider text-base px-8 py-4 transition-colors duration-200"
              data-testid="hero-whatsapp-cta"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-14 grid grid-cols-3 border-t border-white/15"
          data-testid="hero-stats"
        >
          {STATS.map((s) => (
            <div key={s.label} className="pt-5 pr-4 border-r border-white/10 last:border-r-0">
              <p className="font-condensed font-black text-3xl md:text-5xl text-[#ff5a00]">{s.value}</p>
              <p className="font-mono-tech text-[10px] md:text-xs uppercase tracking-[0.2em] text-zinc-400 mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
