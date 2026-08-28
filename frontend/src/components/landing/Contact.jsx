import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, Send, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Reveal from "./Reveal";
import { WA_LINK } from "@/constants/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const LAYANAN = ["Sewa Alat Berat", "Logistik Pengiriman Alat Berat", "Pengadaan Alat Berat", "Layanan Lainnya"];

const inputCls =
  "w-full bg-[#121212] border border-white/15 focus:border-[#ff5a00] outline-none text-white placeholder:text-zinc-600 px-5 py-4 text-sm transition-colors duration-200";

export default function Contact() {
  const [form, setForm] = useState({ nama: "", perusahaan: "", telepon: "", email: "", layanan: LAYANAN[0], pesan: "" });
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${API}/contacts`, form);
      toast.success("Permintaan penawaran terkirim. Tim kami akan segera menghubungi Anda.");
      setForm({ nama: "", perusahaan: "", telepon: "", email: "", layanan: LAYANAN[0], pesan: "" });
    } catch {
      toast.error("Gagal mengirim. Silakan coba lagi atau hubungi kami via WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="kontak" className="py-24 md:py-32 bg-[#0a0a0a] border-t border-white/10" data-testid="contact-section">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <Reveal className="lg:col-span-5">
          <p className="font-mono-tech text-xs uppercase tracking-[0.35em] text-[#ff5a00] mb-4">Kontak</p>
          <h2 className="font-condensed font-black uppercase leading-[0.9] tracking-tight text-5xl md:text-7xl">
            Siap <span className="text-outline">Bergerak?</span>
          </h2>
          <p className="mt-6 text-zinc-400 text-base leading-relaxed max-w-md">
            Ceritakan kebutuhan proyek Anda — tim kami akan menyusun penawaran terbaik dalam 1x24 jam.
          </p>

          <div className="mt-12 space-y-6">
            <div className="flex items-center gap-4">
              <Phone size={20} className="text-[#ff5a00]" />
              <span className="font-mono-tech text-sm text-zinc-300">+62 812-0000-0000</span>
            </div>
            <div className="flex items-center gap-4">
              <Mail size={20} className="text-[#ff5a00]" />
              <span className="font-mono-tech text-sm text-zinc-300">info@triraratunggalputra.co.id</span>
            </div>
            <div className="flex items-center gap-4">
              <MapPin size={20} className="text-[#ff5a00]" />
              <span className="font-mono-tech text-sm text-zinc-300">Jakarta — melayani seluruh Indonesia</span>
            </div>
          </div>

          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-black font-condensed font-bold uppercase tracking-wider px-8 py-4 transition-colors duration-200"
            data-testid="contact-whatsapp-cta"
          >
            <MessageCircle size={18} />
            Chat WhatsApp Langsung
          </a>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7">
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-5" data-testid="contact-form">
            <input required value={form.nama} onChange={set("nama")} placeholder="Nama Lengkap *" className={inputCls} data-testid="contact-input-nama" />
            <input value={form.perusahaan} onChange={set("perusahaan")} placeholder="Nama Perusahaan" className={inputCls} data-testid="contact-input-perusahaan" />
            <input required value={form.telepon} onChange={set("telepon")} placeholder="No. Telepon / WhatsApp *" className={inputCls} data-testid="contact-input-telepon" />
            <input type="email" value={form.email} onChange={set("email")} placeholder="Email" className={inputCls} data-testid="contact-input-email" />
            <select value={form.layanan} onChange={set("layanan")} className={`${inputCls} md:col-span-2`} data-testid="contact-select-layanan">
              {LAYANAN.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
            <textarea
              required
              value={form.pesan}
              onChange={set("pesan")}
              placeholder="Ceritakan kebutuhan Anda: jenis unit, lokasi proyek, durasi sewa... *"
              rows={5}
              className={`${inputCls} md:col-span-2 resize-none`}
              data-testid="contact-textarea-pesan"
            />
            <button
              type="submit"
              disabled={sending}
              className="md:col-span-2 flex items-center justify-center gap-3 bg-[#ff5a00] hover:bg-[#e04f00] disabled:opacity-60 text-black font-condensed font-bold uppercase tracking-wider text-lg px-8 py-5 transition-colors duration-200"
              data-testid="contact-submit-button"
            >
              {sending ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
              {sending ? "Mengirim..." : "Kirim Permintaan Penawaran"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
