/* =========================================================
   Arief Fandi Satria — Portfolio Content Data
   ---------------------------------------------------------
   SEMUA isi dinamis (pendidikan, pengalaman, sertifikasi,
   pencapaian) diatur di file ini. Cukup edit di sini saja.

   Cara kerja tiap kolom:
     { id: "teks Indonesia", en: "English text" }

   Kolom teks murni (tahun, tautan, tag) ditulis langsung.
   ========================================================= */
window.PORTFOLIO = {

  /* ---------------- Pendidikan ---------------- */
  education: [
    {
      degree:   { id: "S1 Teknik Informatika", en: "Bachelor of Informatics Engineering" },
      school:   { id: "Institut Teknologi Sumatera", en: "Institut Teknologi Sumatera (ITERA)" },
      period:   { id: "Semester 6 · Agustus 2024 – perkiraan lulus 2028", en: "6th semester · Aug 2024 – expected graduation 2028" },
      location: { id: "Bandar Lampung, Indonesia", en: "Bandar Lampung, Indonesia" },
      gpa:      "> 3.00 / 4.00", // set null untuk menyembunyikan, contoh: gpa: null

      summary: {
        id: "Menempuh pendidikan Teknik Informatika dengan fokus pada rekayasa perangkat lunak, struktur data & algoritma, serta dasar keamanan siber. Aktif mengerjakan proyek perkuliahan dan belajar mandiri di luar kelas.",
        en: "Pursuing Informatics Engineering with a focus on software engineering, data structures & algorithms, and cybersecurity fundamentals. Active in coursework projects and self-learning outside the classroom."
      },

      coursework: [
        { id: "Struktur Data", en: "Data Structures" },
        { id: "Algoritma & Pemrograman", en: "Algorithms & Programming" },
        { id: "Basis Data", en: "Databases" },
        { id: "Kriptografi", en: "Cryptography" },
        { id: "Jaringan Komputer", en: "Computer Networks" },
        { id: "Sistem Operasi", en: "Operating Systems" }
      ]
    }
  ],

  /* ---------------- Pengalaman ----------------
     Kosong = section otomatis disembunyikan.
     Tambahkan entri dengan menyalin blok di bawah (hapus tanda komentar):

     {
       role:   { id: "Nama Peran/Jabatan", en: "Role name" },
       org:    { id: "Organisasi/Tempat", en: "Organization" },
       type:   { id: "Organisasi", en: "Organization" }, // Organisasi/Kepanitiaan/Magang/Freelance
       period: { id: "2025 — sekarang", en: "2025 — present" },
       points: [
         { id: "Melakukan X sehingga Y.", en: "Did X, resulting in Y." }
       ],
       tags: ["Teamwork", "Python"]
     }
  --------------------------------------------------------------- */
  experience: [
    {
      role:   { id: "Staff Keamanan — Divisi Koordinator Lapangan", en: "Security Staff — Field Coordinator Division" },
      org:    { id: "Informatics Goes to TPB (IGTTPB) · HMIF ITERA", en: "Informatics Goes to TPB (IGTTPB) · HMIF ITERA" },
      type:   { id: "Organisasi & Kepanitiaan", en: "Organization & Committee" },
      period: { id: "2025", en: "2025" },
      points: [
        {
          id: "Menjaga keamanan dan ketertiban acara pengenalan kampus untuk ±212 mahasiswa Teknik Informatika 2025, dalam tim 27 orang yang terbagi 3 sub-divisi (Komdis, Keamanan, Medis).",
          en: "Maintained security and order at a campus orientation event for ±212 first-year Informatics Engineering students, as part of a 27-person team split into 3 sub-divisions (Discipline, Security, Medical)."
        },
        {
          id: "Bertugas di sub-divisi Keamanan (9 staf + 1 kepala sub-divisi) di bawah Divisi Koordinator Lapangan; rencana teknis pengamanan disusun jauh sebelum hari acara.",
          en: "Served in the Security sub-division (9 staff + 1 sub-division head) under the Field Coordinator Division; the security plan was prepared well ahead of the event day."
        },
        {
          id: "Mengamankan acara sehari penuh (05.30–21.30 WIB) dengan hasil: tanpa laporan kehilangan barang, tanpa kendala teknis yang mengganggu, peserta sakit tertangani, dan acara kondusif hingga selesai.",
          en: "Secured a full-day event (05:30–21:30 WIB) with the outcome: no reported lost items, no technical issues disrupting the event, sick participants handled, and the event ran smoothly to completion."
        }
      ],
      tags: ["Security", "Event", "Teamwork"]
    }
  ],

  /* ---------------- Sertifikasi & Pelatihan ---------------- */
  certifications: [
    {
      name:   { id: "Strategic Cybersecurity Management", en: "Strategic Cybersecurity Management" },
      issuer: { id: "AttackIQ", en: "AttackIQ" },
      year:   "2026",
      link:   "https://drive.google.com/file/d/1EZcrkXwit44IAP508lS6_RQQDK6dSxH5/view?usp=sharing",
      tags:   ["Cybersecurity"]
    },
    {
      name:   { id: "Gemini Certified Student", en: "Gemini Certified Student" },
      issuer: { id: "Google for Education", en: "Google for Education" },
      year:   "2026 – 2029",
      link:   "https://drive.google.com/file/d/1h2D3ZtbJt0gwBniFiQ2BORZlPq5c5du-/view?usp=sharing",
      tags:   ["AI", "Google"]
    },
    {
      name:   { id: "GGLM", en: "GGLM" },
      issuer: { id: "Google for Education & Paideia", en: "Google for Education & Paideia" },
      year:   "2026",
      link:   "https://drive.google.com/file/d/1k9dJZN0b9hBq7s_dcjNYrj9aVX9lOl-k/view?usp=sharing",
      tags:   ["AI", "Google"]
    },
    {
      name:   { id: "Skill Readiness Certificate — Employability Skills: Job Ready (With SRC) Bahasa (Advanced Level)", en: "Skill Readiness Certificate — Employability Skills: Job Ready (With SRC) Bahasa (Advanced Level)" },
      issuer: { id: "Wadhwani Foundation", en: "Wadhwani Foundation" },
      year:   "2026",
      link:   "https://drive.google.com/file/d/1iI37wXUWe2bW7lTyeK2382jkuc9OnJF5/view?usp=sharing",
      tags:   ["Employability", "Soft Skills"]
    },
    {
      name:   { id: "Pendamping Proses Produk Halal", en: "Halal Product Process Assistant" },
      issuer: { id: "Kementerian Agama R.I.", en: "Ministry of Religious Affairs of the Republic of Indonesia" },
      year:   "2026",
      desc:   {
        id: "25–27 Maret 2026 · daring · 24 jam pelajaran · dinyatakan lulus",
        en: "25–27 March 2026 · online · 24 class hours · passed"
      },
      link:   "https://drive.google.com/file/d/1V9vMbixO6pIA9PqVaLcufINwHnfxqjlm/view?usp=sharing",
      tags:   ["Training", "Halal"]
    }
  ],

  /* ---------------- Pencapaian & Penghargaan ----------------
     Kosong = sub-bagian otomatis disembunyikan.
     Contoh:

     {
       title: { id: "Nama Lomba/Penghargaan", en: "Award name" },
       desc:  { id: "Deskripsi singkat.", en: "Short description." },
       year:  "2025"
     }
  --------------------------------------------------------------- */
  achievements: []
};
