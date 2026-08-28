import Reveal from "./Reveal";

const CHAPTERS = [
  {
    no: "01",
    title: "Dipercaya Perusahaan Tambang Resmi",
    desc: "Kami telah menjadi mitra penyedia alat berat untuk operasional tambang berizin resmi (IUP/IUPK) di Kalimantan, Sulawesi, dan Papua — dari tambang batu bara hingga nikel.",
  },
  {
    no: "02",
    title: "Rekam Jejak Tanpa Kompromi",
    desc: "Kepatuhan K3, dokumen unit lengkap, dan operator bersertifikat menjadikan setiap proyek berjalan aman, tepat waktu, dan sesuai standar site tambang.",
  },
  {
    no: "03",
    title: "Kemitraan Jangka Panjang",
    desc: "Sebagian besar klien kami memperpanjang kontrak — karena kami hadir bukan sekadar sebagai vendor, melainkan bagian dari tim operasional mereka.",
  },
];

const PARTNERS = [
  { name: "PT Tambang Nusantara Minerals", field: "Batu Bara — Kalimantan Timur" },
  { name: "PT Borneo Coal Energy", field: "Batu Bara — Kalimantan Selatan" },
  { name: "PT Sulawesi Nikel Prima", field: "Nikel — Sulawesi Tenggara" },
  { name: "PT Papua Mineral Resources", field: "Mineral — Papua" },
];

export default function Experience() {
  return (
    <section id="pengalaman" className="py-24 md:py-32" data-testid="experience-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <Reveal>
          <p className="font-mono-tech text-xs uppercase tracking-[0.35em] text-[#ff5a00] mb-4">Pengalaman & Kemitraan</p>
          <h2 className="font-condensed font-black uppercase leading-[0.9] tracking-tight text-5xl md:text-7xl max-w-4xl">
            Manifesto <span className="text-outline">Lapangan Kami</span>
          </h2>
        </Reveal>

        <div className="mt-16 border-t border-l border-white/10 grid grid-cols-1 md:grid-cols-3" data-testid="manifesto-grid">
          {CHAPTERS.map((c, i) => (
            <Reveal key={c.no} delay={i * 0.1}>
              <div className="group border-b border-r border-white/10 p-8 md:p-12 min-h-[300px] flex flex-col transition-colors duration-300 hover:bg-[#121212]" data-testid={`manifesto-chapter-${c.no}`}>
                <span className="font-condensed font-black text-6xl md:text-7xl text-outline group-hover:text-[#ff5a00] group-hover:[-webkit-text-stroke:0px] transition-all duration-300">
                  {c.no}
                </span>
                <h3 className="mt-auto pt-10 font-condensed font-bold uppercase text-2xl md:text-3xl tracking-tight">{c.title}</h3>
                <p className="mt-4 text-zinc-400 text-sm leading-relaxed">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <div className="flex items-end justify-between mb-8">
            <h3 className="font-condensed font-bold uppercase text-3xl md:text-4xl tracking-tight">Mitra Tambang Kami</h3>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-500">*Nama contoh — dapat diganti</span>
          </div>
          <div className="border-t border-white/10" data-testid="partners-list">
            {PARTNERS.map((p, i) => (
              <div
                key={p.name}
                className="group grid grid-cols-12 items-center gap-4 border-b border-white/10 py-6 px-2 transition-colors duration-300 hover:bg-[#121212]"
                data-testid={`partner-row-${i}`}
              >
                <span className="col-span-2 md:col-span-1 font-mono-tech text-sm text-zinc-600 group-hover:text-[#ff5a00] transition-colors">0{i + 1}</span>
                <span className="col-span-10 md:col-span-7 font-condensed font-bold uppercase text-xl md:text-3xl tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                  {p.name}
                </span>
                <span className="col-span-12 md:col-span-4 md:text-right font-mono-tech text-xs uppercase tracking-[0.15em] text-zinc-500">
                  {p.field}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
