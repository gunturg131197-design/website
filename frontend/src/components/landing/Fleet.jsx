import { motion } from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import { IMAGES } from "@/constants/site";

const FLEET = [
  { img: IMAGES.excavator, name: "Hydraulic Excavator", spec: "20 – 45 Ton Class", span: "md:col-span-7", ratio: "aspect-[16/10]" },
  { img: IMAGES.dumpTruck, name: "Articulated Dump Truck", spec: "30 – 40 Ton Payload", span: "md:col-span-5", ratio: "aspect-[4/5] md:aspect-auto md:h-full" },
  { img: IMAGES.crane, name: "Crawler & Mobile Crane", spec: "50 – 150 Ton Capacity", span: "md:col-span-5", ratio: "aspect-[4/5] md:aspect-auto md:h-full" },
  { img: IMAGES.mining, name: "Dukungan Site Tambang", spec: "Full Operational Support", span: "md:col-span-7", ratio: "aspect-[16/10]" },
];

export default function Fleet() {
  return (
    <section id="armada" className="py-24 md:py-32 bg-[#0a0a0a] border-y border-white/10" data-testid="fleet-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.35em] text-[#ff5a00] mb-4">Armada Kami</p>
            <h2 className="font-condensed font-black uppercase leading-[0.9] tracking-tight text-5xl md:text-7xl">
              Mesin Besar. <span className="text-outline">Standar Tinggi.</span>
            </h2>
          </div>
          <p className="max-w-sm text-zinc-400 text-sm md:text-base leading-relaxed">
            Setiap unit melewati inspeksi berkala dan perawatan preventif sebelum dikirim ke lokasi proyek Anda.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-6" data-testid="fleet-grid">
          {FLEET.map((f, i) => (
            <Reveal key={f.name} delay={(i % 2) * 0.1} className={f.span}>
              <motion.figure
                whileHover="hover"
                className={`group relative overflow-hidden border border-white/10 ${f.ratio}`}
                data-testid={`fleet-card-${i}`}
              >
                <motion.img
                  src={f.img}
                  alt={f.name}
                  loading="lazy"
                  variants={{ hover: { scale: 1.06 } }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="absolute inset-0 w-full h-full object-cover img-spotlight"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex items-end justify-between">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-[#ff5a00] mb-2">{f.spec}</p>
                    <h3 className="font-condensed font-bold uppercase text-2xl md:text-3xl tracking-tight">{f.name}</h3>
                  </div>
                  <span className="font-mono-tech text-xs text-zinc-500">0{i + 1}</span>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
