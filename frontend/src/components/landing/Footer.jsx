import { scrollToId } from "./Navbar";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050505]" data-testid="footer">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 bg-[#ff5a00] flex items-center justify-center font-condensed font-black text-black text-lg">TTP</span>
            <span className="font-condensed font-bold uppercase tracking-wide text-lg">
              Trirara <span className="text-zinc-500">Tunggal Putra</span>
            </span>
          </div>
          <p className="mt-6 text-zinc-500 text-sm leading-relaxed max-w-sm">
            Mitra terpercaya penyedia solusi alat berat untuk industri tambang dan konstruksi di seluruh Indonesia.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="font-mono-tech text-xs uppercase tracking-[0.3em] text-zinc-500 mb-5">Navigasi</p>
          <div className="flex flex-col gap-3">
            {["layanan", "armada", "pengalaman", "kontak"].map((id) => (
              <button
                key={id}
                onClick={() => scrollToId(id)}
                className="text-left font-condensed font-bold uppercase text-lg text-zinc-300 hover:text-[#ff5a00] transition-colors duration-200"
                data-testid={`footer-link-${id}`}
              >
                {id}
              </button>
            ))}
          </div>
        </div>
        <div className="md:col-span-4">
          <p className="font-mono-tech text-xs uppercase tracking-[0.3em] text-zinc-500 mb-5">Layanan</p>
          <ul className="space-y-3 text-sm text-zinc-400">
            <li>Sewa Alat Berat</li>
            <li>Logistik Pengiriman Alat Berat</li>
            <li>Pengadaan Alat Berat</li>
            <li>Operator & Maintenance</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <p className="max-w-[1400px] mx-auto px-6 md:px-12 font-mono-tech text-[10px] uppercase tracking-[0.25em] text-zinc-600">
          © {new Date().getFullYear()} PT. Trirara Tunggal Putra — Hak Cipta Dilindungi
        </p>
      </div>
    </footer>
  );
}
