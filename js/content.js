/* =========================================================
   Arief Fandi Satria — Portfolio Content Data
   ---------------------------------------------------------
   SEMUA isi dinamis (pendidikan, pengalaman, sertifikasi,
   pencapaian) diatur di file ini. Cukup edit di sini saja.

   Cara kerja tiap kolom:
     { id: "teks Indonesia", en: "English text" }

   Tandai setiap entri dengan `sample: true` selama masih berupa
   contoh. Setelah Anda ganti dengan data ASLI, ubah menjadi
   `sample: false` (atau hapus barisnya) agar label "Contoh"
   hilang dari website.
   ========================================================= */
window.PORTFOLIO = {

  /* ---------------- Pendidikan ---------------- */
  education: [
    {
      sample: true,
      degree:   { id: "S1 Teknik Informatika", en: "Bachelor of Informatics Engineering" },
      school:   { id: "[Nama Universitas — ganti ini]", en: "[University Name — replace this]" },
      period:   { id: "2023 — sekarang · Semester 5", en: "2023 — present · 5th semester" },
      location: { id: "Indonesia", en: "Indonesia" },
      gpa:      "3.xx / 4.00", // set null untuk menyembunyikan, contoh: gpa: null

      summary: {
        id: "Fokus pada rekayasa perangkat lunak, struktur data & algoritma, serta dasar keamanan siber. Aktif mengerjakan proyek perkuliahan dan belajar mandiri di luar kelas.",
        en: "Focusing on software engineering, data structures & algorithms, and cybersecurity fundamentals. Active in coursework projects and self-learning outside the classroom."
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

  /* ---------------- Pengalaman (organisasi / magang / kepanitiaan) ---------------- */
  experience: [
    {
      sample: true,
      role:   { id: "Anggota Divisi [Nama Divisi]", en: "Member of the [Division] Division" },
      org:    { id: "[Nama Organisasi / Himpunan Mahasiswa]", en: "[Organization / Student Association]" },
      type:   { id: "Organisasi", en: "Organization" },
      period: { id: "2024 — sekarang", en: "2024 — present" },
      points: [
        { id: "Terlibat dalam perencanaan dan pelaksanaan kegiatan organisasi.", en: "Involved in planning and running organizational events." },
        { id: "Bekerja sama lintas divisi untuk mencapai target kegiatan.", en: "Collaborated cross-division to achieve event goals." }
      ],
      tags: ["Teamwork", "Event Planning", "Communication"]
    },
    {
      sample: true,
      role:   { id: "[Posisi Magang / Peran Kepanitiaan]", en: "[Internship Role / Committee Role]" },
      org:    { id: "[Nama Perusahaan / Nama Event]", en: "[Company / Event Name]" },
      type:   { id: "Magang / Kepanitiaan", en: "Internship / Committee" },
      period: { id: "2025", en: "2025" },
      points: [
        { id: "Mengerjakan [tugas] menggunakan [teknologi/alat].", en: "Worked on [task] using [technology/tools]." },
        { id: "Mendokumentasikan proses dan hasil kerja secara terstruktur.", en: "Documented the process and results in a structured way." }
      ],
      tags: ["Python", "Git", "Linux"]
    }
  ],

  /* ---------------- Sertifikasi & Pelatihan ---------------- */
  certifications: [
    {
      sample: true,
      name:   { id: "Memulai Pemrograman dengan Python", en: "Getting Started with Python Programming" },
      issuer: { id: "Dicoding", en: "Dicoding" },
      year:   "2025",
      link:   "", // isi tautan sertifikat bila ada, mis. "https://..."
      tags:   ["Python"]
    },
    {
      sample: true,
      name:   { id: "Belajar Dasar Git dengan GitHub", en: "Git & GitHub Fundamentals" },
      issuer: { id: "Dicoding", en: "Dicoding" },
      year:   "2025",
      link:   "",
      tags:   ["Git"]
    },
    {
      sample: true,
      name:   { id: "[Nama Kursus / Sertifikat Online]", en: "[Course / Online Certificate Name]" },
      issuer: { id: "[Penyelenggara, mis. Coursera / Coursera / MySkill]", en: "[Provider, e.g. Coursera / MySkill]" },
      year:   "2025",
      link:   "",
      tags:   ["Linux"]
    }
  ],

  /* ---------------- Pencapaian & Penghargaan ---------------- */
  achievements: [
    {
      sample: true,
      title: { id: "[Nama Lomba / Penghargaan]", en: "[Competition / Award Name]" },
      desc:  { id: "[Deskripsi singkat pencapaian dan peran Anda di dalamnya].", en: "[Short description of the achievement and your role]." },
      year:  "2025"
    },
    {
      sample: true,
      title: { id: "[Prestasi Akademik / Non-akademik]", en: "[Academic / Non-academic Achievement]" },
      desc:  { id: "[Deskripsi singkat].", en: "[Short description]." },
      year:  "2024"
    }
  ]
};
