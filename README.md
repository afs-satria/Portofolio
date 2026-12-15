# Arief Fandi Satria — Personal Portfolio

Website portofolio pribadi (personal branding) milik **Arief Fandi Satria** — mahasiswa Teknik Informatika.
Dibangun **dari nol** dengan HTML, CSS, dan JavaScript murni. Tanpa framework, tanpa build step.

_A personal portfolio website for **Arief Fandi Satria** — built from scratch with plain HTML, CSS, and JavaScript. No framework, no build step._

---

## ✨ Fitur

- **Neubrutalism** — border tebal, warna blok solid, hard shadow, tipografi tegas. Selaras dengan identitas README GitHub.
- **Bilingual (ID / EN)** — tombol ganti bahasa, pilihan disimpan di `localStorage`.
- **Tema terang & gelap** — mengikuti preferensi sistem, bisa diubah manual.
- **Responsif** — rapi di ponsel, tablet, dan desktop (menu drawer di layar kecil).
- **Animasi halus** — reveal on scroll, marquee, dengan dukungan `prefers-reduced-motion`.
- **Aksesibel** — skip link, struktur semantik, fokus yang jelas, atribut ARIA.
- **Ringan & offline-first** — hanya 1 file HTML, 1 CSS, 1 JS. Font dari Google Fonts (opsional).
- **Siap GitHub Pages** — sudah ada workflow di `.github/workflows/deploy.yml`.

## 📁 Struktur

```
portfolio/
├── index.html                     # halaman utama (satu halaman)
├── css/style.css                  # seluruh desain neubrutalism
├── js/main.js                     # i18n ID/EN, tema, menu, animasi
├── assets/
│   ├── favicon.svg                # favicon
│   └── og-cover.svg               # gambar preview social media
├── .github/workflows/deploy.yml   # auto-deploy ke GitHub Pages
├── .nojekyll                      # agar GitHub Pages tak memproses Jekyll
├── README.md
└── LICENSE
```

## 🚀 Menjalankan secara lokal

Karena ini situs statis, cukup buka `index.html` di browser.
Atau jalankan server lokal sederhana:

```bash
# dengan Node.js
npx serve .

# atau dengan Python
python -m http.server 8080
```

Lalu buka `http://localhost:8080` (atau port yang muncul).

## 🌐 Deploy ke GitHub Pages

### Opsi A — otomatis lewat GitHub Actions (disarankan)

1. Buat repositori baru di GitHub (mis. `portfolio`), **jangan** centang "Add a README".
2. Hubungkan & push:

   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio"
   git branch -M main
   git remote add origin https://github.com/afs-satria/portfolio.git
   git push -u origin main
   ```

3. Di GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Setiap kali `git push` ke `main`, situs otomatis ter-deploy.
   URL: `https://afs-satria.github.io/portfolio/`

### Opsi B — manual

**Settings → Pages → Source: Deploy from a branch → Branch: `main` / `root`.**

> Tips: jika ingin URL utama `https://afs-satria.github.io/`, beri nama repositori `afs-satria.github.io`.

## ✏️ Cara mengubah konten

Semua teks ada di dua tempat:

- **Markup** — `index.html` (teks default & struktur).
- **Terjemahan** — objek `I18N` di `js/main.js` (kunci `id` dan `en`).

Untuk mengubah teks: sunting nilai pada `index.html` **dan** pada `js/main.js`
(keduanya perlu konsisten agar pergantian bahasa tetap benar).

- **Warna & ukuran** — atur variabel di `:root` pada `css/style.css`.
- **Foto profil** — ganti `src` gambar di bagian `.avatar-frame` (`index.html`).
- **Tautan kontak** — ubah `href` pada bagian `#contact`.

## 🛠️ Teknologi

HTML5 · CSS3 (custom properties, grid, flexbox) · JavaScript (ES5+, tanpa dependensi) · GitHub Actions · GitHub Pages

## 📄 Lisensi

Dirilis dengan lisensi [MIT](LICENSE) © 2026 Arief Fandi Satria.
