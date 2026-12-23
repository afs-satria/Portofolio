/* =========================================================
   Arief Fandi Satria — Personal Portfolio
   main.js: bilingual (ID/EN), theme, nav, reveal, copy email,
            and dynamic rendering of content.js sections.
   No dependencies. Vanilla JS only.
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- Translations ---------------- */
  var I18N = {
    id: {
      "doc.title": "Arief Fandi Satria — Mahasiswa Teknik Informatika",
      "a11y.skip": "Lompat ke konten",
      "nav.about": "Tentang",
      "nav.education": "Pendidikan",
      "nav.skills": "Keahlian",
      "nav.experience": "Pengalaman",
      "nav.projects": "Proyek",
      "nav.certifications": "Sertifikasi",
      "nav.contact": "Kontak",

      "hero.badge": "Terbuka untuk magang & kolaborasi",
      "hero.greeting": "Hai, saya",
      "hero.role": "Mahasiswa Teknik Informatika · UI/UX & Frontend",
      "hero.tagline": "Merancang antarmuka yang jelas dan membangun pengalaman web yang ringan — sambil terus belajar.",
      "hero.ctaProjects": "Lihat Proyek",
      "hero.ctaContact": "Hubungi Saya",
      "hero.cv": "Unduh CV",

      "about.label": "Tentang",
      "about.title": "Membangun dengan rasa ingin tahu",
      "about.p1": "Saya Arief Fandi Satria, mahasiswa Teknik Informatika yang percaya bahwa dunia teknologi tidak pernah berhenti berkembang. Saya menikmati proses memperluas wawasan dan mengasah kemampuan lewat berbagai proyek dan tantangan baru.",
      "about.p2": "Dari membangun cipher blok sederhana untuk mata kuliah kriptografi hingga merancang UI/UX portal informasi desa dan mengotomasi animasi SVG lewat GitHub Actions, saya suka mengubah konsep menjadi sesuatu yang nyata — dan belajar dari setiap langkahnya.",
      "about.p3": "Saat ini saya sedang menyiapkan diri untuk dunia kerja: memperdalam UI/UX design dan pengembangan front-end, membangun portofolio proyek nyata, dan terbuka untuk peluang magang maupun kolaborasi.",

      "principles.title": "Cara Saya Bekerja",
      "principles.p1": "Pemecahan Masalah",
      "principles.p2": "Kerja Tim",
      "principles.p3": "Adaptabilitas",
      "principles.p4": "Rasa Ingin Tahu",

      "facts.title": "Sekilas",
      "facts.roleK": "Peran",
      "facts.roleV": "Mahasiswa Teknik Informatika · UI/UX & Frontend",
      "facts.campusK": "Kampus",
      "facts.campusV": "Institut Teknologi Sumatera",
      "facts.locK": "Lokasi",
      "facts.locV": "Bandar Lampung, Indonesia",
      "facts.stageK": "Tahap",
      "facts.stageV": "Semester 6 · Teknik Informatika",
      "facts.focusK": "Fokus",
      "facts.focusV": "UI/UX Design & Pengembangan Front-end",
      "facts.gpaK": "IPK",
      "facts.gpaV": "> 3.00 / 4.00",
      "facts.stackK": "Perkakas",
      "facts.stackV": "Python · JavaScript · HTML/CSS · Git · Linux",
      "facts.langK": "Bahasa",
      "facts.langV": "Indonesia (asli) · Inggris (Advanced — Wadhwani SRC)",

      "education.label": "Pendidikan",
      "education.title": "Latar Belakang Pendidikan",
      "education.gpa": "IPK",
      "education.coursework": "Mata Kuliah Relevan",

      "skills.label": "Keahlian",
      "skills.title": "Perkakas & Kemampuan",
      "skills.cat1": "Bahasa Pemrograman",
      "skills.cat2": "Alat & Lingkungan",
      "skills.cat3": "Desain & UI/UX",
      "skills.cat4": "Frontend",
      "skills.cat5": "Konsep",
      "skills.cat6": "Bahasa",
      "skills.s1": "Kriptografi Dasar",
      "skills.s2": "Struktur Data & Algoritma",
      "skills.s5": "Wireframing",
      "skills.s6": "Design System",
      "skills.s7": "Design Tokens",
      "skills.s8": "Brand Guidelines",
      "skills.s9": "Mobile-first",
      "skills.s10": "Aksesibilitas",
      "skills.s11": "Basis Data",
      "skills.s12": "Jaringan Komputer",
      "skills.s13": "Sistem Operasi",
      "skills.s14": "Indonesia — asli",
      "skills.s15": "Inggris — Advanced (Wadhwani SRC)",
      "skills.s16": "Ikonografi SVG",

      "experience.label": "Pengalaman",
      "experience.title": "Pengalaman & Kegiatan",

      "projects.label": "Proyek",
      "projects.title": "Karya Pilihan",
      "projects.viewRepo": "Lihat Repositori",
      "projects.p1.tag": "Kolaborasi",
      "projects.p1.title": "Portal Informasi Desa Fajar Baru",
      "projects.p1.meta": "UI/UX Designer · 7 kontributor · 2026",
      "projects.p1.desc": "Tugas besar berkelompok: portal informasi resmi Desa Fajar Baru, Kecamatan Jati Agung, Lampung Selatan. Dibangun dengan Next.js 16, TypeScript, Tailwind CSS, dan Supabase — menampilkan profil desa, tautan layanan warga, peta interaktif fasilitas, QR code berpelacakan, serta dashboard admin.",
      "projects.p1.role": "Kontribusi Saya · UI/UX",
      "projects.p1.c1": "Wireframe 3 layar: halaman publik (mobile), login admin, dan dashboard admin",
      "projects.p1.c2": "Palet warna hijau–biru & design token CSS yang diimpor langsung oleh aplikasi",
      "projects.p1.c3": "Brand guidelines: tipografi, aturan logo, dan prinsip mobile-first",
      "projects.p1.c4": "Logo resmi desa dan 6 ikon SVG untuk tautan layanan warga",
      "projects.p2.tag": "Web",
      "projects.p2.title": "Portofolio Pribadi",
      "projects.p2.meta": "Frontend Developer · Proyek pribadi · 2026",
      "projects.p2.desc": "Website yang sedang Anda lihat ini — portofolio pribadi bergaya Neubrutalism yang responsif, dibangun dengan HTML, CSS, dan JavaScript murni tanpa build step. Dilengkapi dua bahasa (ID/EN), dark mode, dukungan aksesibilitas, efek latar interaktif Canvas 2D, dan deploy otomatis ke GitHub Pages lewat GitHub Actions.",
      "projects.p3.tag": "Otomasi",
      "projects.p3.title": "Cat Contribution Graph",
      "projects.p3.meta": "Otomasi SVG · Proyek pribadi · 2026",
      "projects.p3.desc": "Animasi di profil GitHub saya: seekor kucing berjalan menelusuri jalur Hamiltonian di grid kontribusi lalu memakan setiap kotak. SVG dibuat manual tanpa library, dijalankan harian lewat GitHub Actions, lengkap dengan pengujian solver rute dan validasi output.",
      "projects.p4.tag": "Coursework",
      "projects.p4.title": "Enkripsi Block Cipher",
      "projects.p4.meta": "Coursework · Python · 2026",
      "projects.p4.desc": "Cipher mainan 16-bit (jaringan Feistel 4 ronde) untuk tugas kelompok mata kuliah kriptografi, dilengkapi mode operasi ECB, CBC, dan CTR serta pengujian. Dibuat untuk memahami konsepnya, bukan untuk penggunaan nyata.",

      "certifications.label": "Sertifikasi",
      "certifications.title": "Sertifikasi & Pelatihan",
      "certifications.verify": "Verifikasi",
      "certifications.achievementsTitle": "Pencapaian & Penghargaan",

      "sample.badge": "Contoh",

      "contact.label": "Kontak",
      "contact.title": "Mari Terhubung",
      "contact.text": "Saya terbuka untuk kolaborasi, proyek belajar bersama, atau sekadar bertukar pikiran soal teknologi. Jangan ragu untuk menyapa!",
      "contact.emailCta": "Kirim Email",
      "contact.copy": "Salin Email",
      "contact.copied": "Email Tersalin!",
      "contact.cv": "Unduh CV",
      "contact.socialGithub": "GitHub",
      "contact.socialLinkedin": "LinkedIn",
      "contact.socialEmail": "Email",
      "contact.socialPhone": "Telepon",

      "footer.note": "Dirancang & dibangun sendiri dengan HTML, CSS & JavaScript.",
      "footer.back": "Kembali ke atas ↑"
    },

    en: {
      "doc.title": "Arief Fandi Satria — Informatics Engineering Student",
      "a11y.skip": "Skip to content",
      "nav.about": "About",
      "nav.education": "Education",
      "nav.skills": "Skills",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.certifications": "Certifications",
      "nav.contact": "Contact",

      "hero.badge": "Open to internships & collaboration",
      "hero.greeting": "Hi, I'm",
      "hero.role": "Informatics Engineering Student · UI/UX & Frontend",
      "hero.tagline": "Designing clear interfaces and building lightweight web experiences — while never stopping learning.",
      "hero.ctaProjects": "View Projects",
      "hero.ctaContact": "Contact Me",
      "hero.cv": "Download CV",

      "about.label": "About",
      "about.title": "Building with curiosity",
      "about.p1": "I'm Arief Fandi Satria, an Informatics Engineering student who believes technology never stops evolving. I enjoy broadening my horizons and sharpening my skills through projects and new challenges.",
      "about.p2": "From building a toy block cipher for my cryptography course to designing the UI/UX of a village information portal and automating an SVG animation with GitHub Actions, I love turning concepts into something real — and learning from every step.",
      "about.p3": "Right now I'm preparing for the professional world: deepening my UI/UX design and front-end development skills, building a portfolio of real projects, and staying open to internships and collaborations.",

      "principles.title": "How I Work",
      "principles.p1": "Problem Solving",
      "principles.p2": "Teamwork",
      "principles.p3": "Adaptability",
      "principles.p4": "Curiosity",

      "facts.title": "Quick Facts",
      "facts.roleK": "Role",
      "facts.roleV": "Informatics Engineering Student · UI/UX & Frontend",
      "facts.campusK": "Campus",
      "facts.campusV": "Institut Teknologi Sumatera (ITERA)",
      "facts.locK": "Location",
      "facts.locV": "Bandar Lampung, Indonesia",
      "facts.stageK": "Stage",
      "facts.stageV": "6th semester · Informatics Engineering",
      "facts.focusK": "Focus",
      "facts.focusV": "UI/UX Design & Front-end Development",
      "facts.gpaK": "GPA",
      "facts.gpaV": "> 3.00 / 4.00",
      "facts.stackK": "Toolkit",
      "facts.stackV": "Python · JavaScript · HTML/CSS · Git · Linux",
      "facts.langK": "Languages",
      "facts.langV": "Indonesian (native) · English (Advanced — Wadhwani SRC)",

      "education.label": "Education",
      "education.title": "Educational Background",
      "education.gpa": "GPA",
      "education.coursework": "Relevant Coursework",

      "skills.label": "Skills",
      "skills.title": "Toolkit & Abilities",
      "skills.cat1": "Programming Languages",
      "skills.cat2": "Tools & Environment",
      "skills.cat3": "Design & UI/UX",
      "skills.cat4": "Frontend",
      "skills.cat5": "Concepts",
      "skills.cat6": "Languages",
      "skills.s1": "Cryptography Basics",
      "skills.s2": "Data Structures & Algorithms",
      "skills.s5": "Wireframing",
      "skills.s6": "Design System",
      "skills.s7": "Design Tokens",
      "skills.s8": "Brand Guidelines",
      "skills.s9": "Mobile-first",
      "skills.s10": "Accessibility",
      "skills.s11": "Databases",
      "skills.s12": "Computer Networks",
      "skills.s13": "Operating Systems",
      "skills.s14": "Indonesian — native",
      "skills.s15": "English — Advanced (Wadhwani SRC)",
      "skills.s16": "SVG Iconography",

      "experience.label": "Experience",
      "experience.title": "Experience & Activities",

      "projects.label": "Projects",
      "projects.title": "Selected Work",
      "projects.viewRepo": "View Repository",
      "projects.p1.tag": "Collaboration",
      "projects.p1.title": "Desa Fajar Baru Information Portal",
      "projects.p1.meta": "UI/UX Designer · 7 contributors · 2026",
      "projects.p1.desc": "A group capstone project: the official information portal for Desa Fajar Baru, Jati Agung, South Lampung. Built with Next.js 16, TypeScript, Tailwind CSS, and Supabase — featuring a village profile, resident service links, an interactive facility map, trackable QR codes, and an admin dashboard.",
      "projects.p1.role": "My Contribution · UI/UX",
      "projects.p1.c1": "Wireframes for 3 screens: public page (mobile), admin login, and admin dashboard",
      "projects.p1.c2": "Green–blue color palette and CSS design tokens imported directly by the app",
      "projects.p1.c3": "Brand guidelines: typography, logo rules, and mobile-first principles",
      "projects.p1.c4": "Official village logo and 6 SVG icons for the resident service links",
      "projects.p2.tag": "Web",
      "projects.p2.title": "Personal Portfolio",
      "projects.p2.meta": "Frontend Developer · Personal project · 2026",
      "projects.p2.desc": "The site you're looking at now — a responsive Neubrutalist personal portfolio built with plain HTML, CSS, and JavaScript, no build step. Includes bilingual support (ID/EN), dark mode, accessibility support, Canvas 2D interactive background effects, and automatic deployment to GitHub Pages via GitHub Actions.",
      "projects.p3.tag": "Automation",
      "projects.p3.title": "Cat Contribution Graph",
      "projects.p3.meta": "SVG Automation · Personal project · 2026",
      "projects.p3.desc": "The animation on my GitHub profile: a cat walks a Hamiltonian path across my contribution grid and eats every square. Hand-built SVG with no libraries, running daily via GitHub Actions, complete with route solver tests and output validation.",
      "projects.p4.tag": "Coursework",
      "projects.p4.title": "Enkripsi Block Cipher",
      "projects.p4.meta": "Coursework · Python · 2026",
      "projects.p4.desc": "A 16-bit toy cipher (4-round Feistel network) built for a cryptography group assignment, complete with ECB, CBC, and CTR modes of operation and tests. Made to understand the concepts, not for real-world use.",

      "certifications.label": "Certifications",
      "certifications.title": "Certifications & Training",
      "certifications.verify": "Verify",
      "certifications.achievementsTitle": "Achievements & Awards",

      "sample.badge": "Sample",

      "contact.label": "Contact",
      "contact.title": "Let's Connect",
      "contact.text": "I'm open to collaborations, learning projects, or just talking about technology. Feel free to say hi!",
      "contact.emailCta": "Send Email",
      "contact.copy": "Copy Email",
      "contact.copied": "Email Copied!",
      "contact.cv": "Download CV",
      "contact.socialGithub": "GitHub",
      "contact.socialLinkedin": "LinkedIn",
      "contact.socialEmail": "Email",
      "contact.socialPhone": "Phone",

      "footer.note": "Handcrafted with HTML, CSS & JavaScript.",
      "footer.back": "Back to top ↑"
    }
  };

  var STORAGE_LANG = "afs-lang";
  var STORAGE_THEME = "afs-theme";
  var root = document.documentElement;

  /* ---------------- Small helpers ---------------- */
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function pick(field, lang) {
    if (field == null) return "";
    if (typeof field === "string") return field;
    if (field[lang] != null) return field[lang];
    if (field.id != null) return field.id;
    if (field.en != null) return field.en;
    return "";
  }

  function setSectionVisible(sectionEl, visible) {
    if (!sectionEl) return;
    sectionEl.hidden = !visible;
    var link = document.querySelector('.nav a[href="#' + sectionEl.id + '"]');
    if (link) link.hidden = !visible;
  }

  /* ---------------- Language ---------------- */
  function applyLanguage(lang) {
    var dict = I18N[lang] || I18N.id;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.textContent = dict[key];
    });

    document.title = dict["doc.title"] || document.title;
    root.lang = lang;
    root.setAttribute("data-lang", lang);

    var current = document.getElementById("langCurrent");
    var other = document.getElementById("langOther");
    if (current && other) {
      current.textContent = lang.toUpperCase();
      other.textContent = lang === "id" ? "EN" : "ID";
    }

    try { localStorage.setItem(STORAGE_LANG, lang); } catch (e) { /* ignore */ }
    /* CV download follows the active language. */
    document.querySelectorAll("[data-cv]").forEach(function (a) {
      a.setAttribute("href", lang === "en"
        ? "assets/CV-Arief-Fandi-Satria-EN.pdf"
        : "assets/CV-Arief-Fandi-Satria.pdf");
    });
    renderContent(lang);
    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: lang } }));
  }

  function initLanguage() {
    var stored = null;
    try { stored = localStorage.getItem(STORAGE_LANG); } catch (e) { /* ignore */ }
    var lang = stored || "id";
    applyLanguage(lang);

    var toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        applyLanguage(root.getAttribute("data-lang") === "id" ? "en" : "id");
      });
    }
  }

  /* ---------------- Dynamic content (content.js) ---------------- */
  function renderContent(lang) {
    var data = window.PORTFOLIO || {};
    var dict = I18N[lang] || I18N.id;

    function t(key) { return dict[key] || key; }
    function tr(field) { return esc(pick(field, lang)); }
    function sampleBadge(item) {
      return item && item.sample ? '<span class="sample-badge">' + esc(t("sample.badge")) + "</span>" : "";
    }

    /* --- Education --- */
    var eduHost = document.getElementById("education-content");
    if (eduHost) {
      var edu = data.education || [];
      eduHost.innerHTML = edu.map(function (e) {
        var courses = (e.coursework || []).map(function (c) {
          return "<li>" + tr(c) + "</li>";
        }).join("");
        var gpaLine = e.gpa ? " · " + esc(t("education.gpa")) + " " + esc(e.gpa) : "";
        return '<article class="edu-card reveal">' +
            sampleBadge(e) +
            '<div class="edu-main">' +
              "<h3>" + tr(e.degree) + "</h3>" +
              '<p class="edu-school">' + tr(e.school) + "</p>" +
              '<p class="edu-meta">' + tr(e.period) + " · " + tr(e.location) + gpaLine + "</p>" +
              '<p class="edu-summary">' + tr(e.summary) + "</p>" +
            "</div>" +
            (courses
              ? '<div class="edu-courses"><h4>' + esc(t("education.coursework")) + '</h4><ul class="tag-list tag-list-sm">' + courses + "</ul></div>"
              : "") +
          "</article>";
      }).join("");
    }

    /* --- Experience --- */
    var expHost = document.getElementById("experience-content");
    var expSection = document.getElementById("experience");
    if (expHost) {
      var exp = data.experience || [];
      setSectionVisible(expSection, exp.length > 0);
      expHost.innerHTML = '<ol class="timeline">' + exp.map(function (x) {
        var pts = (x.points || []).map(function (p) { return "<li>" + tr(p) + "</li>"; }).join("");
        var tags = (x.tags || []).map(function (tg) { return "<li>" + esc(tg) + "</li>"; }).join("");
        return '<li class="timeline-item reveal">' +
            '<span class="timeline-dot" aria-hidden="true"></span>' +
            '<div class="timeline-body">' +
              '<div class="timeline-head">' +
                "<h3>" + tr(x.role) + "</h3>" +
                '<span class="badge badge-blue">' + tr(x.type) + "</span>" +
                sampleBadge(x) +
              "</div>" +
              '<p class="timeline-meta">' + tr(x.org) + " · " + tr(x.period) + "</p>" +
              (pts ? '<ul class="bullet-list">' + pts + "</ul>" : "") +
              (tags ? '<ul class="tag-list tag-list-sm">' + tags + "</ul>" : "") +
            "</div>" +
          "</li>";
      }).join("") + "</ol>";
    }

    /* --- Certifications --- */
    var certHost = document.getElementById("certifications-content");
    if (certHost) {
      var certs = data.certifications || [];
      certHost.innerHTML = certs.map(function (c) {
        var tags = (c.tags || []).map(function (tg) { return "<li>" + esc(tg) + "</li>"; }).join("");
        var link = c.link
          ? '<a class="cert-link" href="' + esc(c.link) + '" target="_blank" rel="noopener">' +
            esc(t("certifications.verify")) + ' <span aria-hidden="true">→</span></a>'
          : "";
        return '<article class="cert-card reveal">' +
            sampleBadge(c) +
            "<h3>" + tr(c.name) + "</h3>" +
            '<p class="cert-issuer">' + tr(c.issuer) + "</p>" +
            (c.desc ? '<p class="cert-desc">' + tr(c.desc) + "</p>" : "") +
            (tags ? '<ul class="tag-list tag-list-sm">' + tags + "</ul>" : "") +
            '<div class="cert-foot"><span class="cert-year">' + esc(c.year || "") + "</span>" + link + "</div>" +
          "</article>";
      }).join("");
    }

    /* --- Achievements --- */
    var achHost = document.getElementById("achievements-content");
    if (achHost) {
      var ach = data.achievements || [];
      achHost.innerHTML = ach.length
        ? '<h3 class="sub-title">' + esc(t("certifications.achievementsTitle")) + '</h3><ul class="award-list">' +
          ach.map(function (a) {
            return '<li class="award reveal">' +
                '<span class="award-year">' + esc(a.year || "") + "</span>" +
                '<div class="award-body"><strong>' + tr(a.title) + "</strong><p>" + tr(a.desc) + "</p>" +
                sampleBadge(a) + "</div>" +
              "</li>";
          }).join("") + "</ul>"
        : "";
    }

    observeReveals();
  }

  /* ---------------- Theme ---------------- */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var icon = document.querySelector(".theme-icon");
    if (icon) icon.textContent = theme === "dark" ? "☾" : "☀";
    try { localStorage.setItem(STORAGE_THEME, theme); } catch (e) { /* ignore */ }
  }

  function initTheme() {
    var stored = null;
    try { stored = localStorage.getItem(STORAGE_THEME); } catch (e) { /* ignore */ }
    if (!stored) {
      stored = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(stored);

    var toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
    }
  }

  /* ---------------- Mobile menu ---------------- */
  function initMenu() {
    var toggle = document.getElementById("menuToggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* ---------------- Reveal on scroll ---------------- */
  var revealObserver = null;

  function getRevealObserver() {
    if (revealObserver) return revealObserver;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return null;
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    return revealObserver;
  }

  function observeReveals() {
    var io = getRevealObserver();
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(function (el) {
      if (io) io.observe(el);
      else el.classList.add("is-visible");
    });
  }

  /* ---------------- Interactive effects ---------------- */
  /* Effects run on both fine pointers (mouse/pen) and touch devices.
     Only "reduce motion" turns them off. */
  function reduceMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /* 1. Background dot grid — a fixed canvas behind the page content.
        Dots near the pointer grow and take an accent colour, then spring
        back when the pointer leaves. Touch spawns a ripple as well. */
  function initBgDots() {
    if (reduceMotion() || !document.body) return;

    var canvas = document.createElement("canvas");
    canvas.className = "bg-dots";
    canvas.setAttribute("aria-hidden", "true");
    document.body.insertBefore(canvas, document.body.firstChild);

    var ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) { canvas.remove(); return; }

    var SPACING = 36;        // grid step (CSS px)
    var INFLUENCE = 140;     // pointer influence radius
    var BASE_R = 1.5;        // resting dot radius
    var MAX_R = 5.4;         // fully charged dot radius
    var ACCENT_VARS = ["--yellow", "--pink", "--blue", "--green"];
    var RIPPLE_LIFE = 650;   // ms
    var RIPPLE_MAX = 240;    // px

    var colors = { ink: "#111111", accents: ["#ffd93d", "#ff6b9d", "#4dabf7", "#51cf66"] };
    var width = 0, height = 0, dpr = 1;
    var dots = [];
    var pointer = { x: 0, y: 0, active: false };
    var pulses = [];
    var base = document.createElement("canvas");
    var baseCtx = base.getContext("2d");
    var running = false;

    function readColors() {
      var cs = getComputedStyle(document.documentElement);
      var ink = cs.getPropertyValue("--ink").trim();
      if (ink) colors.ink = ink;
      ACCENT_VARS.forEach(function (name, i) {
        var v = cs.getPropertyValue(name).trim();
        if (v) colors.accents[i] = v;
      });
    }

    /* Pre-render the resting grid once; per frame we only redraw lit dots. */
    function build() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = base.width = Math.round(width * dpr);
      canvas.height = base.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      baseCtx.clearRect(0, 0, width, height);
      baseCtx.globalAlpha = 0.16;
      baseCtx.fillStyle = colors.ink;

      dots = [];
      var cols = Math.ceil(width / SPACING) + 1;
      var rows = Math.ceil(height / SPACING) + 1;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var x = c * SPACING + SPACING / 2;
          var y = r * SPACING + SPACING / 2;
          dots.push({ x: x, y: y, e: 0, ci: (c * 3 + r * 5) % 4 });
          baseCtx.beginPath();
          baseCtx.arc(x, y, BASE_R, 0, Math.PI * 2);
          baseCtx.fill();
        }
      }
      baseCtx.globalAlpha = 1;

      render(performance.now());   // paint the resting grid immediately
    }

    function render(now) {
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(base, 0, 0, width, height);

      var px = pointer.active ? pointer.x : -9999;
      var py = pointer.active ? pointer.y : -9999;
      var inf2 = INFLUENCE * INFLUENCE;

      /* Advance ripple rings: they expand and fade out. */
      var livePulses = [];
      for (var i = 0; i < pulses.length; i++) {
        var p = pulses[i];
        var age = now - p.t0;
        if (age >= RIPPLE_LIFE) continue;
        var t = age / RIPPLE_LIFE;
        p.radius = RIPPLE_MAX * (1 - (1 - t) * (1 - t));
        p.alpha = 1 - t;
        livePulses.push(p);
      }
      pulses = livePulses;

      var changed = false;

      /* Update energies (target 0 unless near pointer or a ripple ring). */
      for (var j = 0; j < dots.length; j++) {
        var d = dots[j];
        var target = 0;

        if (pointer.active) {
          var dx = d.x - px, dy = d.y - py;
          var dist2 = dx * dx + dy * dy;
          if (dist2 < inf2) {
            var f = 1 - Math.sqrt(dist2) / INFLUENCE;
            target = f * f * (3 - 2 * f);   // smoothstep
          }
        }

        for (var k = 0; k < pulses.length; k++) {
          var pp = pulses[k];
          var rx = d.x - pp.x, ry = d.y - pp.y;
          var pd = Math.abs(Math.sqrt(rx * rx + ry * ry) - pp.radius);
          if (pd < 44) {
            var boost = (1 - pd / 44) * pp.alpha;
            if (boost > target) target = boost;
          }
        }

        if (d.e !== target) {
          d.e += (target - d.e) * 0.18;
          if (Math.abs(target - d.e) < 0.004) d.e = target;
          changed = true;
        }
      }

      /* Lit dots (only those with energy). */
      for (var m = 0; m < dots.length; m++) {
        var hd = dots[m];
        if (hd.e <= 0.01) continue;
        ctx.globalAlpha = 0.35 + 0.65 * hd.e;
        ctx.fillStyle = colors.accents[hd.ci];
        ctx.beginPath();
        ctx.arc(hd.x, hd.y, BASE_R + (MAX_R - BASE_R) * hd.e, 0, Math.PI * 2);
        ctx.fill();
      }

      /* Ripple rings. */
      for (var n = 0; n < pulses.length; n++) {
        var rp = pulses[n];
        ctx.globalAlpha = rp.alpha * 0.5;
        ctx.strokeStyle = colors.accents[n % colors.accents.length];
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, Math.max(1, rp.radius), 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      return changed || pulses.length > 0;
    }

    function loop(now) {
      if (render(now)) requestAnimationFrame(loop);
      else running = false;
    }

    function start() {
      if (running) return;
      running = true;
      requestAnimationFrame(loop);
    }

    /* Mouse / pen */
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      pointer.active = true;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      start();
    }, { passive: true });

    document.documentElement.addEventListener("pointerleave", function () {
      pointer.active = false;
      start();
    }, { passive: true });

    window.addEventListener("blur", function () {
      pointer.active = false;
      start();
    });

    /* Touch: light dots around the finger, drop a ripple on tap. */
    document.addEventListener("touchstart", function (e) {
      var t = e.touches && e.touches[0];
      if (!t) return;
      pointer.active = true;
      pointer.x = t.clientX;
      pointer.y = t.clientY;
      pulses.push({ x: t.clientX, y: t.clientY, t0: performance.now(), radius: 0, alpha: 1 });
      if (pulses.length > 6) pulses.shift();
      start();
    }, { passive: true });

    document.addEventListener("touchmove", function (e) {
      var t = e.touches && e.touches[0];
      if (!t) return;
      pointer.active = true;
      pointer.x = t.clientX;
      pointer.y = t.clientY;
      start();
    }, { passive: true });

    document.addEventListener("touchend", function () {
      pointer.active = false;
      start();
    }, { passive: true });

    document.addEventListener("touchcancel", function () {
      pointer.active = false;
      start();
    }, { passive: true });

    /* Keep the grid crisp when the viewport or theme changes. */
    var resizeTimer = 0;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 140);
    });

    if (window.MutationObserver) {
      new MutationObserver(function () {
        readColors();
        build();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    }

    readColors();
    build();
  }

  /* 2. Magnetic buttons & chips — element leans toward the pointer/finger. */
  function initMagnetic() {
    if (reduceMotion()) return;

    var selector = ".btn, .chip, .social-link";
    var strength = 0.28;

    function attach(el) {
      if (el.dataset.magnetic === "1") return;
      if (el.closest && el.closest(".site-header")) return; // keep header controls steady
      el.dataset.magnetic = "1";
      el.classList.add("magnetic");

      function pull(x, y) {
        var r = el.getBoundingClientRect();
        var dx = x - (r.left + r.width / 2);
        var dy = y - (r.top + r.height / 2);
        var max = 9;
        el.style.translate =
          Math.max(-max, Math.min(max, dx * strength)).toFixed(2) + "px " +
          Math.max(-max, Math.min(max, dy * strength)).toFixed(2) + "px";
      }
      function release() {
        el.style.translate = "";
      }

      el.addEventListener("pointermove", function (e) {
        pull(e.clientX, e.clientY);
      });
      el.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch") pull(e.clientX, e.clientY);
      }, { passive: true });
      el.addEventListener("pointerup", function (e) {
        if (e.pointerType === "touch") release();
      }, { passive: true });
      el.addEventListener("pointercancel", release, { passive: true });
      el.addEventListener("pointerleave", release);
    }

    document.querySelectorAll(selector).forEach(attach);

    /* Re-attach to elements rendered later (language switch re-renders content). */
    document.addEventListener("languagechange", function () {
      document.querySelectorAll(selector).forEach(attach);
    });
  }

  /* 3. 3D tilt + dynamic hard shadow on cards. */
  function initTilt() {
    if (reduceMotion()) return;

    var selector = ".project-card, .cert-card, .skill-card";
    var maxTilt = 6;

    function attach(el) {
      if (el.dataset.tilt === "1") return;
      el.dataset.tilt = "1";
      el.classList.add("tilt");

      function apply(x, y) {
        var r = el.getBoundingClientRect();
        var px = (x - r.left) / r.width - 0.5;   // -0.5 .. 0.5
        var py = (y - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", (px * maxTilt).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-py * maxTilt).toFixed(2) + "deg");
        /* shadow shifts opposite to the tilt so the card feels lifted */
        el.style.setProperty("--sx", (-px * 8).toFixed(2) + "px");
        el.style.setProperty("--sy", (-py * 8).toFixed(2) + "px");
        el.classList.add("is-tilting");
      }
      function reset() {
        el.style.removeProperty("--rx");
        el.style.removeProperty("--ry");
        el.style.removeProperty("--sx");
        el.style.removeProperty("--sy");
        el.classList.remove("is-tilting");
      }

      el.addEventListener("pointermove", function (e) {
        apply(e.clientX, e.clientY);
      });
      el.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch") apply(e.clientX, e.clientY);
      }, { passive: true });
      el.addEventListener("pointerup", function (e) {
        if (e.pointerType === "touch") reset();
      }, { passive: true });
      el.addEventListener("pointercancel", reset, { passive: true });
      el.addEventListener("pointerleave", reset);
    }

    document.querySelectorAll(selector).forEach(attach);

    document.addEventListener("languagechange", function () {
      document.querySelectorAll(selector).forEach(attach);
    });
  }

  /* ---------------- Active nav link ---------------- */
  function initActiveNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) map[id] = a;
    });
    var ids = Object.keys(map);
    if (!ids.length || !("IntersectionObserver" in window)) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (a) { a.classList.remove("active"); });
          map[entry.target.id].classList.add("active");
        }
      });
    }, { threshold: 0.35, rootMargin: "-20% 0px -55% 0px" });
    ids.forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---------------- Copy email ---------------- */
  function initCopyEmail() {
    var btn = document.getElementById("copyEmail");
    if (!btn) return;

    function getText(key, fallback) {
      var lang = root.getAttribute("data-lang") || "id";
      var dict = I18N[lang] || I18N.id;
      return dict[key] || fallback;
    }

    function fallbackCopy(text, cb) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
      cb();
    }

    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-email") || "";
      function done() {
        btn.textContent = getText("contact.copied", "Copied!");
        setTimeout(function () { btn.textContent = getText("contact.copy", "Copy Email"); }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(function () { fallbackCopy(email, done); });
      } else {
        fallbackCopy(email, done);
      }
    });

    document.addEventListener("languagechange", function () {
      btn.textContent = getText("contact.copy", btn.textContent);
    });
  }

  /* ---------------- Back to top ---------------- */
  function initBackToTop() {
    function scrollTop(instant) {
      var reduce = reduceMotion();
      try {
        window.scrollTo({ top: 0, left: 0, behavior: (instant || reduce) ? "auto" : "smooth" });
      } catch (e) {
        window.scrollTo(0, 0); // very old browsers: options object unsupported
      }
      /* Keep the URL clean — no lingering #top fragment. */
      if (window.history && window.history.replaceState) {
        try { window.history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) { /* ignore */ }
      }
    }

    document.addEventListener("click", function (e) {
      var link = e.target.closest ? e.target.closest('a[href="#top"]') : null;
      if (!link) return;
      e.preventDefault();
      scrollTop(false);
    });

    /* If the page loads with #top already in the URL, jump up immediately. */
    if (window.location.hash === "#top") scrollTop(true);
  }

  /* ---------------- Footer year ---------------- */
  function initYear() {
    var el = document.querySelector("[data-year]");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------------- Boot ---------------- */
  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    initLanguage();  // also triggers renderContent()
    initTheme();
    initMenu();
    observeReveals();
    initActiveNav();
    initCopyEmail();
    initBackToTop();
    initYear();
    initBgDots();
    initMagnetic();
    initTilt();
  });
})();
