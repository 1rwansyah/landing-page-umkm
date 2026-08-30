# Tenun Cerita — Landing Page UMKM

Landing page untuk UMKM tenun/kerajinan tangan, dibangun dengan Next.js 14
(App Router) dan CSS murni (tanpa framework CSS), sudah responsif dari
desktop hingga mobile.

## Struktur

- `app/layout.js` — layout utama + pemuatan font (Fraunces, Work Sans, IBM Plex Mono)
- `app/page.js` — merangkai semua section di satu halaman
- `app/globals.css` — seluruh design token & styling
- `components/` — Header, Hero, About, Services, Testimonials, Contact, Footer

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Yang perlu disesuaikan

- Ganti nomor WhatsApp di `components/Hero.jsx`, `components/Contact.jsx`,
  dan `components/Footer.jsx` (`6281200000000`) dengan nomor asli.
- Ganti alamat, jam layanan, dan tautan Instagram di `components/Contact.jsx`
  dan `components/Footer.jsx`.
- Form kontak saat ini hanya menampilkan pesan "terkirim" di sisi klien.
  Hubungkan `handleSubmit` di `components/Contact.jsx` ke API/email service
  (mis. Resend, Formspree, atau API route Next.js sendiri) agar pesan benar-benar terkirim.
- Ilustrasi hero & about dibuat dari SVG pola anyaman — bisa diganti dengan
  foto produk asli bila tersedia.
