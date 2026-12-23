# Arief Fandi Satria — Personal Portfolio

Website portofolio pribadi (*personal branding*) milik **Arief Fandi Satria** — mahasiswa Teknik Informatika semester 6.
Dibangun **dari nol** dengan HTML, CSS, dan JavaScript murni. Tanpa framework, tanpa build step.

Dokumen ini menjelaskan **apa saja yang perlu ada** dan **cara mengisinya** agar portofolio siap dipakai untuk melamar magang/kerja.

---

## 🎯 Untuk apa portofolio ini?

Portofolio ini bukan hanya daftar repo GitHub. Tujuannya membuktikan **pengalaman, kemampuan, dan cara Anda bekerja** kepada calon pemberi kerja/HRD. Karena itu isinya mencakup pengalaman, pendidikan, proyek, sertifikasi, dan pencapaian — bukan kode saja.

## 🧩 Isi portofolio (bagian & alasan)

| Bagian | Kenapa penting |
|---|---|
| **Tentang / Profil** | Ringkasan diri 3–5 baris; siapa Anda & tujuan karier. |
| **Pendidikan** | Menunjukkan latar akademik, semester, IPK (opsional), mata kuliah relevan. |
| **Keahlian** | Hard skill (bahasa, alat) + soft skill. Kata kunci untuk HRD. |
| **Pengalaman** | Organisasi, kepanitiaan, magang, freelance — bukti kerja tim & inisiatif. |
| **Proyek** | Bukti kemampuan teknis. Tulis **masalah → solusi → teknologi → hasil**. |
| **Sertifikasi & Pelatihan** | Kursus/sertifikat menambah kredibilitas & bukti belajar mandiri. |
| **Pencapaian / Penghargaan** | Lomba, prestasi, kontribusi — pembeda dari kandidat lain. |
| **CV (unduh PDF)** | HRD sering butuh versi 1 halaman. Wajib ada. |
| **Kontak** | Email, LinkedIn, GitHub — jalan untuk menghubungi Anda. |

## 📁 Struktur berkas

```
portfolio/
├── index.html                     # struktur halaman (kerangka + teks statis)
├── cv.html                        # sumber CV (1 halaman A4, ID/EN) → dicetak ke PDF
├── css/style.css                  # seluruh desain neubrutalism
├── js/
│   ├── content.js                 # ⭐ DATA ANDA (pendidikan, pengalaman, sertifikasi, pencapaian)
│   └── main.js                    # bilingual ID/EN, tema, menu, animasi + render content.js
├── assets/
│   ├── favicon.svg
│   ├── og-cover.svg
│   ├── profile.jpg
│   ├── CV-Arief-Fandi-Satria.pdf     # CV bahasa Indonesia (dipakai tombol saat situs ID)
│   └── CV-Arief-Fandi-Satria-EN.pdf  # CV bahasa Inggris (dipakai tombol saat situs EN)
├── .github/workflows/deploy.yml   # auto-deploy ke GitHub Pages
├── .nojekyll
├── README.md
└── LICENSE
```

## ✍️ Cara mengisi data (paling sering diubah)

Buka **`js/content.js`**. Semua entri punya format dua bahasa:

```js
{
  sample: true,
  degree: { id: "S1 Teknik Informatika", en: "Bachelor of Informatics Engineering" },
  ...
}
```

- **Ganti** teks `[...]` dengan data asli Anda.
- Setelah entri diganti, ubah **`sample: true` menjadi `sample: false`**
  (atau hapus barisnya). Label oranye **"Contoh/Sample"** akan hilang.

Yang tersedia di `js/content.js`:
- `education` — pendidikan
- `experience` — organisasi / magang / kepanitiaan
- `certifications` — sertifikasi & kursus
- `achievements` — pencapaian & penghargaan

> Ingin menambah entri? Cukup salin satu blok `{ ... }`, pisahkan dengan koma.

### Teks yang bukan di `content.js`
Teks statis (profil, keahlian, proyek, kontak) ada di dua tempat dan harus konsisten:
1. `index.html` — teks default & struktur
2. `js/main.js` — objek `I18N` (kunci `id` dan `en`)

## 📄 CV

CV dibuat dari **`cv.html`** (1 halaman A4, satu kolom, ramah ATS) dan dicetak ke PDF
dengan Chrome — sehingga PDF berisi teks asli yang bisa diseleksi/dibaca mesin.

Dua versi:
- `assets/CV-Arief-Fandi-Satria.pdf` — Bahasa Indonesia
- `assets/CV-Arief-Fandi-Satria-EN.pdf` — English

Tombol **"Unduh CV"** di situs otomatis memilih file sesuai bahasa aktif (ID/EN).

### Cara mencetak ulang CV setelah mengubah `cv.html`

```powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
& $chrome --headless=new --disable-gpu --no-pdf-header-footer `
  --print-to-pdf="D:\DATA\portfolio\assets\CV-Arief-Fandi-Satria.pdf" `
  "file:///D:/DATA/portfolio/cv.html"
& $chrome --headless=new --disable-gpu --no-pdf-header-footer `
  --print-to-pdf="D:\DATA\portfolio\assets\CV-Arief-Fandi-Satria-EN.pdf" `
  "file:///D:/DATA/portfolio/cv.html?lang=en"
```

Atau buka `cv.html` di browser lalu **Ctrl + P → Save as PDF** (matikan header/footer).

## 🚀 Menjalankan secara lokal

Buka `index.html` di browser, atau jalankan server lokal:

```bash
npx serve .
# atau
python -m http.server 8080
```

## 🌐 Deploy ke GitHub Pages

1. Buat repo baru di GitHub (mis. `portfolio`), **jangan** centang "Add a README".
2. Push:

   ```bash
   git remote add origin https://github.com/afs-satria/portfolio.git
   git push -u origin main
   ```

3. **Settings → Pages → Source: GitHub Actions**.
4. Setiap `git push` ke `main` akan otomatis ter-deploy.

   URL: `https://afs-satria.github.io/portfolio/`

> Ingin URL utama `https://afs-satria.github.io/`? Beri nama repo `afs-satria.github.io`.

## ✅ Checklist sebelum publikasi

- [ ] Ganti semua placeholder `[...]` di `js/content.js`
- [ ] Set `sample: false` di semua entri asli
- [x] Tambahkan `assets/CV-Arief-Fandi-Satria.pdf` (+ versi EN)
- [ ] Periksa tautan GitHub & LinkedIn di `index.html`
- [x] (Opsional) Ganti foto profil menjadi gambar lokal di `assets/`
- [ ] Cek tampilan di ponsel & desktop

## 🛠️ Teknologi

HTML5 · CSS3 · JavaScript (tanpa dependensi) · GitHub Actions · GitHub Pages

## 📄 Lisensi

[MIT](LICENSE) © 2026 Arief Fandi Satria
