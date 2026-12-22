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
      "hero.role": "Mahasiswa Teknik Informatika",
      "hero.tagline": "Menjelajah teknologi, membangun hal-hal kecil yang bermakna, dan terus belajar.",
      "hero.ctaProjects": "Lihat Proyek",
      "hero.ctaContact": "Hubungi Saya",
      "hero.cv": "Unduh CV",

      "about.label": "Tentang",
      "about.title": "Membangun dengan rasa ingin tahu",
      "about.p1": "Saya Arief Fandi Satria, mahasiswa Teknik Informatika yang percaya bahwa dunia teknologi tidak pernah berhenti berkembang. Saya menikmati proses memperluas wawasan dan mengasah kemampuan lewat berbagai proyek dan tantangan baru.",
      "about.p2": "Dari membangun cipher blok sederhana untuk mata kuliah kriptografi hingga mengotomasi animasi SVG lewat GitHub Actions, saya suka mengubah konsep menjadi sesuatu yang nyata — dan belajar dari setiap langkahnya.",
      "about.p3": "Saat ini saya sedang menyiapkan diri untuk dunia kerja: memperkuat dasar rekayasa perangkat lunak, membangun portofolio proyek nyata, dan terbuka untuk peluang magang maupun kolaborasi.",

      "principles.title": "Cara Saya Bekerja",
      "principles.p1": "Pemecahan Masalah",
      "principles.p2": "Kerja Tim",
      "principles.p3": "Adaptabilitas",
      "principles.p4": "Rasa Ingin Tahu",

      "facts.title": "Sekilas",
      "facts.roleK": "Peran",
      "facts.roleV": "Mahasiswa Teknik Informatika",
      "facts.campusK": "Kampus",
      "facts.campusV": "Institut Teknologi Sumatera",
      "facts.stageK": "Tahap",
      "facts.stageV": "Semester 6 · Teknik Informatika",
      "facts.focusK": "Fokus",
      "facts.focusV": "Perangkat Lunak & Keamanan Siber",
      "facts.stackK": "Perkakas",
      "facts.stackV": "Python · Git · Linux · Bash",
      "facts.langK": "Bahasa",
      "facts.langV": "Indonesia (asli) · Inggris (profesional)",

      "education.label": "Pendidikan",
      "education.title": "Latar Belakang Pendidikan",
      "education.gpa": "IPK",
      "education.coursework": "Mata Kuliah Relevan",

      "skills.label": "Keahlian",
      "skills.title": "Perkakas & Kemampuan",
      "skills.cat1": "Bahasa Pemrograman",
      "skills.cat2": "Alat & Lingkungan",
      "skills.cat3": "Konsep & Praktik",
      "skills.s1": "Kriptografi Dasar",
      "skills.s2": "Struktur Data & Algoritma",
      "skills.s3": "Version Control",
      "skills.s4": "Problem Solving",

      "experience.label": "Pengalaman",
      "experience.title": "Pengalaman & Kegiatan",

      "projects.label": "Proyek",
      "projects.title": "Karya Pilihan",
      "projects.viewRepo": "Lihat Repositori",
      "projects.p1.tag": "Coursework",
      "projects.p1.title": "Enkripsi Block Cipher",
      "projects.p1.desc": "Cipher mainan 16-bit (jaringan Feistel 4 ronde) untuk tugas kelompok mata kuliah kriptografi, dilengkapi mode operasi ECB, CBC, dan CTR. Dibuat untuk memahami konsepnya, bukan untuk penggunaan nyata.",
      "projects.p2.tag": "Otomasi",
      "projects.p2.title": "Cat Contribution Graph",
      "projects.p2.desc": "Animasi di profil GitHub saya: seekor kucing berjalan menelusuri jalur Hamiltonian di grid kontribusi lalu memakan setiap kotak. SVG dibuat manual tanpa library, dijalankan harian lewat GitHub Actions.",
      "projects.p3.tag": "Web",
      "projects.p3.title": "Portofolio Pribadi",
      "projects.p3.desc": "Website yang sedang Anda lihat ini — portofolio pribadi yang ringan dan responsif, dibangun dengan HTML, CSS, dan JavaScript murni tanpa build step, lengkap dengan dukungan dua bahasa (ID/EN).",
      "projects.p4.tag": "Kolaborasi",
      "projects.p4.title": "Portal Informasi Desa Fajar Baru",
      "projects.p4.desc": "Tugas besar berkelompok: portal informasi resmi Desa Fajar Baru, Kecamatan Jati Agung, Lampung Selatan. Dibangun dengan Next.js 16, TypeScript, Tailwind CSS, dan Supabase — menampilkan profil desa, tautan layanan warga, peta interaktif fasilitas, QR code berpelacakan, serta dashboard admin.",
      "projects.p4.role": "Kontribusi Saya · UI/UX",
      "projects.p4.c1": "Wireframe 3 layar: halaman publik (mobile), login admin, dan dashboard admin",
      "projects.p4.c2": "Palet warna hijau–biru & design token CSS yang diimpor langsung oleh aplikasi",
      "projects.p4.c3": "Brand guidelines: tipografi, aturan logo, dan prinsip mobile-first",
      "projects.p4.c4": "Logo resmi desa dan 6 ikon SVG untuk tautan layanan warga",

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
      "hero.role": "Informatics Engineering Student",
      "hero.tagline": "Exploring technology, building small meaningful things, and never stopping learning.",
      "hero.ctaProjects": "View Projects",
      "hero.ctaContact": "Contact Me",
      "hero.cv": "Download CV",

      "about.label": "About",
      "about.title": "Building with curiosity",
      "about.p1": "I'm Arief Fandi Satria, an Informatics Engineering student who believes technology never stops evolving. I enjoy broadening my horizons and sharpening my skills through projects and new challenges.",
      "about.p2": "From building a toy block cipher for my cryptography course to automating an SVG animation with GitHub Actions, I love turning concepts into something real — and learning from every step.",
      "about.p3": "Right now I'm preparing for the professional world: strengthening my software engineering fundamentals, building a portfolio of real projects, and staying open to internships and collaborations.",

      "principles.title": "How I Work",
      "principles.p1": "Problem Solving",
      "principles.p2": "Teamwork",
      "principles.p3": "Adaptability",
      "principles.p4": "Curiosity",

      "facts.title": "Quick Facts",
      "facts.roleK": "Role",
      "facts.roleV": "Informatics Engineering Student",
      "facts.campusK": "Campus",
      "facts.campusV": "Institut Teknologi Sumatera (ITERA)",
      "facts.stageK": "Stage",
      "facts.stageV": "6th semester · Informatics Engineering",
      "facts.focusK": "Focus",
      "facts.focusV": "Software & Cybersecurity",
      "facts.stackK": "Toolkit",
      "facts.stackV": "Python · Git · Linux · Bash",
      "facts.langK": "Languages",
      "facts.langV": "Indonesian (native) · English (professional)",

      "education.label": "Education",
      "education.title": "Educational Background",
      "education.gpa": "GPA",
      "education.coursework": "Relevant Coursework",

      "skills.label": "Skills",
      "skills.title": "Toolkit & Abilities",
      "skills.cat1": "Programming Languages",
      "skills.cat2": "Tools & Environment",
      "skills.cat3": "Concepts & Practices",
      "skills.s1": "Cryptography Basics",
      "skills.s2": "Data Structures & Algorithms",
      "skills.s3": "Version Control",
      "skills.s4": "Problem Solving",

      "experience.label": "Experience",
      "experience.title": "Experience & Activities",

      "projects.label": "Projects",
      "projects.title": "Selected Work",
      "projects.viewRepo": "View Repository",
      "projects.p1.tag": "Coursework",
      "projects.p1.title": "Enkripsi Block Cipher",
      "projects.p1.desc": "A 16-bit toy cipher (4-round Feistel network) built for a cryptography group assignment, complete with ECB, CBC, and CTR modes of operation. Made to understand the concepts, not for real-world use.",
      "projects.p2.tag": "Automation",
      "projects.p2.title": "Cat Contribution Graph",
      "projects.p2.desc": "The animation on my GitHub profile: a cat walks a Hamiltonian path across my contribution grid and eats every square. Hand-built SVG with no libraries, running daily via GitHub Actions.",
      "projects.p3.tag": "Web",
      "projects.p3.title": "Personal Portfolio",
      "projects.p3.desc": "The site you're looking at now — a lightweight, responsive personal portfolio built with plain HTML, CSS, and JavaScript, no build step, with bilingual support (ID/EN).",
      "projects.p4.tag": "Collaboration",
      "projects.p4.title": "Desa Fajar Baru Information Portal",
      "projects.p4.desc": "A group capstone project: the official information portal for Desa Fajar Baru, Jati Agung, South Lampung. Built with Next.js 16, TypeScript, Tailwind CSS, and Supabase — featuring a village profile, resident service links, an interactive facility map, trackable QR codes, and an admin dashboard.",
      "projects.p4.role": "My Contribution · UI/UX",
      "projects.p4.c1": "Wireframes for 3 screens: public page (mobile), admin login, and admin dashboard",
      "projects.p4.c2": "Green–blue color palette and CSS design tokens imported directly by the app",
      "projects.p4.c3": "Brand guidelines: typography, logo rules, and mobile-first principles",
      "projects.p4.c4": "Official village logo and 6 SVG icons for the resident service links",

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

  /* 1. Cursor trail — colorful neubrutalist blocks left behind the pointer,
        angled along the direction of movement. Works with a finger too. */
  function initCursorTrail() {
    if (reduceMotion() || !document.body) return;

    var COLORS = ["trail-yellow", "trail-pink", "trail-blue", "trail-green"];
    var MIN_DIST = 22;          // px travelled before the next block drops
    var MAX_BLOCKS = 28;        // cap live nodes for performance

    var lastX = null, lastY = null;
    var colorIndex = 0;
    var live = 0;

    function spawn(x, y, angle) {
      if (live >= MAX_BLOCKS) return;
      var block = document.createElement("span");
      block.className = "cursor-trail " + COLORS[colorIndex % COLORS.length];
      block.setAttribute("aria-hidden", "true");
      /* position + slight random jitter keeps the trail organic rather than mechanical */
      var jx = (Math.random() - 0.5) * 6;
      var jy = (Math.random() - 0.5) * 6;
      block.style.translate = (x + jx).toFixed(1) + "px " + (y + jy).toFixed(1) + "px";
      block.style.setProperty("--rot", angle.toFixed(1) + "deg");
      document.body.appendChild(block);
      colorIndex++;
      live++;

      block.addEventListener("animationend", function () {
        live--;
        block.remove();
      });
    }

    function handleMove(x, y) {
      if (lastX === null) {
        lastX = x;
        lastY = y;
        return;
      }
      var dx = x - lastX;
      var dy = y - lastY;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MIN_DIST) return;

      spawn(x, y, Math.atan2(dy, dx) * (180 / Math.PI));
      lastX = x;
      lastY = y;
    }

    function reset() {
      lastX = null;
      lastY = null;
    }

    /* Mouse / pen / stylus */
    document.addEventListener("pointermove", function (e) {
      handleMove(e.clientX, e.clientY);
    }, { passive: true });

    /* Touch: pointermove stops once the browser starts scrolling, but passive
       touchmove keeps firing — so the trail follows the finger during scroll. */
    document.addEventListener("touchstart", function (e) {
      var t = e.touches && e.touches[0];
      if (!t) return;
      lastX = t.clientX;
      lastY = t.clientY;
      spawn(t.clientX, t.clientY, 0);   // instant feedback on tap
    }, { passive: true });

    document.addEventListener("touchmove", function (e) {
      var t = e.touches && e.touches[0];
      if (!t) return;
      handleMove(t.clientX, t.clientY);
    }, { passive: true });

    document.addEventListener("touchend", reset, { passive: true });
    document.addEventListener("touchcancel", reset, { passive: true });

    document.documentElement.addEventListener("pointerleave", reset, { passive: true });
    window.addEventListener("blur", reset);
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
    initCursorTrail();
    initMagnetic();
    initTilt();
  });
})();
