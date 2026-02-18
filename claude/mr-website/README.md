# Yayasan Magnet Rezeki — Website

Modern Vue 3 + Vite + Tailwind CSS landing page untuk Yayasan Magnet Rezeki.

## 🚀 Setup & Instalasi

```bash
# 1. Masuk ke folder project
cd magnet-rezeki-website

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Build untuk production
npm run build

# 5. Preview build
npm run preview
```

## 📁 Struktur Project

```
magnet-rezeki-website/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── TheNavbar.vue       # Fixed navbar dengan scroll effect
│   │   └── TheFooter.vue       # Footer dengan sosial media
│   ├── sections/
│   │   ├── HeroSection.vue     # Hero dengan stats & animasi
│   │   ├── AboutSection.vue    # Tentang kami & 3 pilar
│   │   ├── VisiMisiSection.vue # Visi misi & 3 poin
│   │   ├── LembagaSection.vue  # Grid lembaga + filter kategori
│   │   ├── ProgramSection.vue  # 6 program pendidikan
│   │   ├── BukuSection.vue     # 6 koleksi buku
│   │   ├── KomunitasSection.vue # 3 tingkat komunitas
│   │   ├── KorwilSection.vue   # 22+ wilayah dikelompok per pulau
│   │   └── CtaSection.vue      # Call to action final
│   ├── App.vue                 # Root component + reveal observer
│   ├── main.js                 # App entry point
│   └── style.css               # Global styles + Tailwind directives
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🎨 Design System

**Warna utama:**
- Navy `#0B1F4A` — warna dominan (background, teks)
- Gold `#C9921A` / Gold Light `#F0B429` — aksen utama
- Cream `#FAF7F0` — background section terang

**Font:**
- Display: `Cormorant Garamond` (judul, heading besar)
- Body: `Plus Jakarta Sans` (teks umum, UI)

**Komponen custom (di style.css):**
- `.btn-gold` — tombol utama
- `.btn-ghost-light` — tombol outline putih
- `.btn-ghost-dark` — tombol outline navy
- `.section-tag` — label kecil di atas heading
- `.section-title` — heading section utama
- `.card-base` / `.card-hover` — card standar
- `.reveal` — animasi scroll reveal (di-trigger dari App.vue)

## ✨ Fitur

- ✅ Fully responsive (mobile-first)
- ✅ Scroll reveal animation (IntersectionObserver)
- ✅ Sticky navbar dengan scroll effect
- ✅ Filter kategori lembaga (reactive dengan Vue)
- ✅ Mobile hamburger menu dengan transition
- ✅ Custom scrollbar
- ✅ Shimmer text animation pada judul
- ✅ Floating orbs & hex pattern backgrounds

## 🔧 Kustomisasi

Untuk mengubah data konten, edit bagian `<script setup>` di masing-masing file section. Semua data (lembaga, program, korwil, dll) didefinisikan sebagai JavaScript object/array sehingga mudah diupdate.

Untuk integrasi dengan backend/CMS, ganti data statis dengan API call menggunakan `fetch` atau library seperti `axios`.
