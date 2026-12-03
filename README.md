# Save Our Souls (SOS) — Brand Website

Website showcase resmi **Save Our Souls (SOS)** yang dibangun berdasarkan [PRD.md](PRD.md) dan [DesignSystem.md](DesignSystem.md) menggunakan HTML semantik, Tailwind CSS terkompilasi, CSS custom properties, dan Vanilla JavaScript.

## Struktur Proyek

```text
SOS/
├── index.html                 # Landing page 8 section + dialog modal produk
├── package.json               # Konfigurasi script build Tailwind CSS
├── src/
│   └── input.css              # Entry Tailwind CSS & mapping token @theme
├── css/
│   ├── styles.css             # Hasil compile Tailwind CSS (production-ready)
│   └── custom.css             # CSS custom properties (:root), aksesibilitas, reduced-motion
├── js/
│   ├── config.js              # Konfigurasi kontak resmi (WA, IG), pesan, & galeri editorial
│   ├── products.js            # Data katalog produk terstruktur
│   ├── ordering.js            # Generator tautan WhatsApp (URL-encoded) & Instagram
│   ├── catalog.js             # Renderer grid katalog & galeri editorial
│   ├── modal.js               # Controller modal detail produk (A11y, focus trap, Esc)
│   └── main.js                # Menu mobile, active nav tracking, dan subtle reveal
└── assets/
    ├── icons/                 # Wordmark/logo SOS
    └── images/
        ├── hero/              # Foto campaign hero (desktop 16:9 & mobile 4:5)
        ├── about/             # Visual editorial About Us (4:5)
        ├── products/          # Foto produk (rasio 1:1)
        └── editorial/         # 3–5 gambar kurasi Editorial Archive
```

## Menjalankan Build Tailwind CSS

1. Build CSS terkompilasi (production):
   ```bash
   npm run build:css
   ```
2. Watch mode saat mengembangkan tampilan:
   ```bash
   npm run watch:css
   ```

## Panduan Mengganti Placeholder ke Aset Resmi

1. **Aset Visual (`assets/`):**
   - Ganti wordmark di `assets/icons/sos-wordmark.svg` dengan logo resmi SOS (atau sesuaikan path `src` di `index.html`).
   - Masukkan foto asli ke `assets/images/hero/`, `assets/images/about/`, `assets/images/products/`, dan `assets/images/editorial/`. Disarankan format `.webp` atau `.avif` terkompresi dengan rasio konsisten (`1:1` untuk kartu produk).
2. **Kontak Resmi & Galeri Editorial (`js/config.js`):**
   - Isi `contact.whatsappNumber` dengan nomor resmi termasuk kode negara tanpa `+` (misal `"6281234567890"`), serta `contact.whatsappDisplay`.
   - Isi `contact.instagramHandle` dan `contact.instagramUrl` (`"https://instagram.com/..."`).
   - Isi `contact.email` atau `contact.location` jika ingin ditampilkan di section Contact.
   - Perbarui `editorialGallery` dengan path gambar, `alt`, dan caption resmi.
   - Ubah `isPlaceholderMode: false` setelah seluruh konten resmi terpasang.
3. **Katalog Produk (`js/products.js`):**
   - Perbarui array `window.SOS_PRODUCTS` dengan `id`, `name`, `price` (angka IDR), `images[]`, `description`, `batch` (opsional), `availability` (isi **hanya** jika stok terverifikasi), dan `sizeOptions` (opsional).
   - Ubah `isPlaceholder: false` pada setiap produk final.
4. **Copy Hero & About Us (`index.html`):**
   - Ganti headline/tagline Hero dan narasi resmi *About Us* di `index.html` setelah disetujui pemilik brand.
