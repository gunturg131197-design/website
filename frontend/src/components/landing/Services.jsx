import { Tractor, Truck, PackageCheck, Wrench, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { scrollToId } from "./Navbar";

const SERVICES = [
  {
    no: "01",
    icon: Tractor,
    title: "Sewa Alat Berat",
    desc: "Ekskavator, bulldozer, wheel loader, hingga crane — unit terawat dengan jam operasional fleksibel, harian hingga kontrak tahunan.",
    tags: ["Ekskavator", "Bulldozer", "Crane", "Loader"],
    span: "md:col-span-7",
  },
  {
    no: "02",
    icon: Truck,
    title: "Logistik Pengiriman Alat Berat",
    desc: "Pengiriman unit lintas pulau dengan lowbed trailer, perizinan lengkap, dan pengawalan hingga titik proyek.",
    tags: ["Lowbed Trailer", "Lintas Pulau", "Door to Site"],
    span: "md:col-span-5",
  },
  {
    no: "03",
    icon: PackageCheck,
    title: "Pengadaan Alat Berat",
    desc: "Pengadaan unit baru maupun bekas berkualitas dari brand ternama, termasuk negosiasi, inspeksi, dan serah terima.",
    tags: ["Unit Baru & Bekas", "Inspeksi", "Serah Terima"],
    span: "md:col-span-5",
  },
  {
    no: "04",
    icon: Wrench,
    title: "Layanan Pendukung Lainnya",
    desc: "Operator bersertifikat SIO, mekanik standby di site, program perawatan preventif, dan suku cadang genuine.",
    tags: ["Operator SIO", "Maintenance", "Sparepart"],
    span: "md:col-span-7",
  },
];

export default function Services() {
  return (
    <section id="layanan" className="py-24 md:py-32" data-testid="services-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <Reveal>
          <p className="font-mono-tech text-xs uppercase tracking-[0.35em] text-[#ff5a00] mb-4">Layanan Kami</p>
          <h2 className="font-condensed font-black uppercase leading-[0.9] tracking-tight text-5xl md:text-7xl max-w-3xl">
            Satu Mitra. <span className="text-outline">Semua Kebutuhan Alat Berat.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-px bg-white/10 border border-white/10" data-testid="services-grid">
          {SERVICES.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.08} className={s.span}>
              <article
                className="group relative h-full bg-[#121212] p-8 md:p-12 flex flex-col justify-between min-h-[320px] transition-colors duration-300 hover:bg-[#1a1a1a]"
                data-testid={`service-card-${s.no}`}
              >
                <div className="flex items-start justify-between">
                  <s.icon size={40} strokeWidth={1.5} className="text-[#ff5a00] transition-transform duration-300 group-hover:-translate-y-1" />
                  <span className="font-mono-tech text-sm text-zinc-600 group-hover:text-[#ff5a00] transition-colors duration-300">/{s.no}</span>
                </div>
                <div className="mt-10">
                  <h3 className="font-condensed font-bold uppercase text-3xl md:text-4xl tracking-tight">{s.title}</h3>
                  <p className="mt-4 text-zinc-400 text-sm md:text-base leading-relaxed max-w-md">{s.desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <span key={t} className="font-mono-tech text-[10px] uppercase tracking-[0.15em] border border-white/15 text-zinc-400 px-3 py-1.5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => scrollToId("kontak")}
                  aria-label={`Minta penawaran untuk ${s.title}`}
                  className="absolute top-8 right-8 md:top-12 md:right-12 w-11 h-11 border border-white/15 flex items-center justify-center text-zinc-400 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#ff5a00] hover:text-black hover:border-[#ff5a00]"
                  data-testid={`service-cta-${s.no}`}
                >
                  <ArrowUpRight size={18} />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
