# PRD — PT. Trirara Tunggal Putra Landing Page

## Problem Statement (original)
"Build a landing page: buatkan saya website company profile bernama Trirara Tunggal Putra, isi kontennya adalah layanan sewa-menyewa alat berat, Logistik pengiriman alat berat, pengadaan alat berat dan lain-lainnya. masukkan pengalaman kerjasama dengan perusahaan tambang resmi"

## User Choices
- Tema gelap industrial (dark industrial)
- Form kontak/penawaran tersimpan di database + tombol WhatsApp
- Nama mitra tambang = placeholder (dapat diganti)
- Bahasa Indonesia saja
- Tanpa halaman admin

## Architecture
- Frontend: React 19 + Tailwind + framer-motion + lenis + react-fast-marquee (CRA/craco, port 3000)
- Backend: FastAPI (port 8001, prefix /api) — POST /api/contacts, GET /api/contacts, GET /api/
- Database: MongoDB via MONGO_URL, collection `contacts` (uuid string ids, no ObjectId exposure)
- Design: /app/design_guidelines.json — Barlow Condensed / Manrope / JetBrains Mono, #050505 bg, #FF5A00 safety orange

## Implemented (2026-08-28)
- Kinetic hero dengan masked line-by-line reveal + parallax background (foto open-pit mine)
- Editorial marquee lambat (outline + solid orange)
- Bento grid layanan: Sewa Alat Berat, Logistik Pengiriman, Pengadaan, Layanan Pendukung
- Showcase armada asimetris (ekskavator, dump truck, crane, site tambang) dengan hover zoom
- Manifesto bernomor 01–03 + daftar mitra tambang placeholder (ditandai "nama contoh")
- Form permintaan penawaran tersimpan ke MongoDB + toast sukses/gagal
- Tombol WhatsApp (navbar, hero, kontak, floating) — nomor asli +62 812-4392-0403

## Update 2026-08-28 (kontak resmi)
- WA: 081243920403 (wa.me/6281243920403), Email: gunturg1311@gmail.com, Alamat: Citraland Tallasa City, Kota Makassar

## Update 2026-08-28 (notifikasi email)
- Setiap POST /api/contacts kini mengirim email notifikasi HTML bermerek ke OWNER_EMAIL (gunturg1311@gmail.com) via Emergent managed Resend (EMERGENT_EMAIL_KEY di backend/.env)
- Email gagal tidak menggagalkan penyimpanan pesan (fail-soft, tercatat di log)
- Hero: awalan "PT." dihapus dari overline sesuai permintaan user

## Update 2026-08-28 (theme WordPress)
- Theme WordPress lengkap dibuat di /app/wordpress-theme/trirara-tunggal-putra/ (zip: trirara-tunggal-putra.zip)
- Isi: style.css (header theme + seluruh CSS), functions.php (CPT ttp_quote + AJAX handler + wp_mail ke gunturg1311@gmail.com), front-page.php, header/footer.php, index.php, js/main.js
- Form penawaran tersimpan sebagai post type "Permintaan Penawaran" di wp-admin + email via wp_mail (perlu SMTP plugin di WP untuk deliverability)
- Noise overlay, smooth scroll lenis, scroll-reveal semua seksi

## Verified
- POST /api/contacts via curl + via UI (toast sukses, data masuk DB — 2 entri uji)
- Screenshot semua seksi: hero, layanan, armada, pengalaman, kontak — OK

## Backlog / Next Tasks
- P0: Ganti nomor WhatsApp & email dengan kontak asli (file: src/constants/site.js)
- P0: Ganti nama mitra tambang placeholder dengan nama resmi
- P1: Halaman admin untuk melihat pesan masuk (butuh auth)
- P1: Notifikasi email (Resend) setiap ada penawaran masuk
- P2: Halaman detail armada / katalog unit dengan spesifikasi lengkap
- P2: Sitemap + meta SEO + Open Graph

## Test Credentials
- Tidak ada auth. Lihat /app/memory/test_credentials.md
