import Marquee from "react-fast-marquee";

const ITEMS = ["Trirara Tunggal Putra", "Sewa Alat Berat", "Logistik Alat Berat", "Pengadaan Unit"];

export default function EditorialMarquee() {
  return (
    <div className="border-y border-white/10 bg-[#0a0a0a] py-6 overflow-hidden" data-testid="editorial-marquee" aria-hidden="true">
      <Marquee speed={28} gradient={false} pauseOnHover>
        {ITEMS.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className={`font-condensed font-black uppercase text-5xl md:text-7xl tracking-tight px-8 ${i % 2 === 0 ? "text-outline" : "text-[#ff5a00]"}`}>
              {item}
            </span>
            <span className="w-3 h-3 bg-[#ff5a00] rotate-45 mx-4" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
