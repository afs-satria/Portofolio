/* =========================================================
   Arief Fandi Satria — Personal Portfolio
   main.js: bilingual (ID/EN), theme, nav, reveal, copy email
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
      "nav.skills": "Keahlian",
      "nav.projects": "Proyek",
      "nav.contact": "Kontak",

      "hero.badge": "Terbuka untuk kolaborasi",
      "hero.greeting": "Hai, saya",
      "hero.role": "Mahasiswa Teknik Informatika",
      "hero.tagline": "Menjelajah teknologi, membangun hal-hal kecil yang bermakna, dan terus belajar.",
      "hero.ctaProjects": "Lihat Proyek",
      "hero.ctaContact": "Hubungi Saya",

      "about.label": "Tentang",
      "about.title": "Membangun dengan rasa ingin tahu",
      "about.p1": "Saya Arief Fandi Satria, mahasiswa Teknik Informatika yang percaya bahwa dunia teknologi tidak pernah berhenti berkembang. Saya menikmati proses memperluas wawasan dan mengasah kemampuan lewat berbagai proyek dan tantangan baru.",
      "about.p2": "Dari membangun cipher blok sederhana untuk mata kuliah kriptografi hingga mengotomasi animasi SVG lewat GitHub Actions, saya suka mengubah konsep menjadi sesuatu yang nyata — dan belajar dari setiap langkahnya.",

      "principles.title": "Cara Saya Bekerja",
      "principles.p1": "Pemecahan Masalah",
      "principles.p2": "Kerja Tim",
      "principles.p3": "Adaptabilitas",
      "principles.p4": "Rasa Ingin Tahu",

      "facts.title": "Sekilas",
      "facts.roleK": "Peran",
      "facts.roleV": "Mahasiswa Teknik Informatika",
      "facts.focusK": "Fokus",
      "facts.focusV": "Perangkat Lunak & Dasar Keamanan Siber",
      "facts.stackK": "Perkakas",
      "facts.stackV": "Python · Git · Linux · Bash",
      "facts.langK": "Bahasa",
      "facts.langV": "Indonesia (asli) · Inggris (profesional)",

      "skills.label": "Keahlian",
      "skills.title": "Perkakas & Kemampuan",
      "skills.cat1": "Bahasa Pemrograman",
      "skills.cat2": "Alat & Lingkungan",
      "skills.cat3": "Konsep & Praktik",
      "skills.s1": "Kriptografi Dasar",
      "skills.s2": "Struktur Data & Algoritma",
      "skills.s3": "Version Control",
      "skills.s4": "Problem Solving",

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

      "contact.label": "Kontak",
      "contact.title": "Mari Terhubung",
      "contact.text": "Saya terbuka untuk kolaborasi, proyek belajar bersama, atau sekadar bertukar pikiran soal teknologi. Jangan ragu untuk menyapa!",
      "contact.emailCta": "Kirim Email",
      "contact.copy": "Salin Email",
      "contact.copied": "Email Tersalin!",

      "footer.note": "Dirancang & dibangun sendiri dengan HTML, CSS & JavaScript.",
      "footer.back": "Kembali ke atas ↑"
    },

    en: {
      "doc.title": "Arief Fandi Satria — Informatics Engineering Student",
      "a11y.skip": "Skip to content",
      "nav.about": "About",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.contact": "Contact",

      "hero.badge": "Open to collaboration",
      "hero.greeting": "Hi, I'm",
      "hero.role": "Informatics Engineering Student",
      "hero.tagline": "Exploring technology, building small meaningful things, and never stopping learning.",
      "hero.ctaProjects": "View Projects",
      "hero.ctaContact": "Contact Me",

      "about.label": "About",
      "about.title": "Building with curiosity",
      "about.p1": "I'm Arief Fandi Satria, an Informatics Engineering student who believes technology never stops evolving. I enjoy broadening my horizons and sharpening my skills through projects and new challenges.",
      "about.p2": "From building a toy block cipher for my cryptography course to automating an SVG animation with GitHub Actions, I love turning concepts into something real — and learning from every step.",

      "principles.title": "How I Work",
      "principles.p1": "Problem Solving",
      "principles.p2": "Teamwork",
      "principles.p3": "Adaptability",
      "principles.p4": "Curiosity",

      "facts.title": "Quick Facts",
      "facts.roleK": "Role",
      "facts.roleV": "Informatics Engineering Student",
      "facts.focusK": "Focus",
      "facts.focusV": "Software & Cybersecurity Fundamentals",
      "facts.stackK": "Toolkit",
      "facts.stackV": "Python · Git · Linux · Bash",
      "facts.langK": "Languages",
      "facts.langV": "Indonesian (native) · English (professional)",

      "skills.label": "Skills",
      "skills.title": "Toolkit & Abilities",
      "skills.cat1": "Programming Languages",
      "skills.cat2": "Tools & Environment",
      "skills.cat3": "Concepts & Practices",
      "skills.s1": "Cryptography Basics",
      "skills.s2": "Data Structures & Algorithms",
      "skills.s3": "Version Control",
      "skills.s4": "Problem Solving",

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

      "contact.label": "Contact",
      "contact.title": "Let's Connect",
      "contact.text": "I'm open to collaborations, learning projects, or just talking about technology. Feel free to say hi!",
      "contact.emailCta": "Send Email",
      "contact.copy": "Copy Email",
      "contact.copied": "Email Copied!",

      "footer.note": "Handcrafted with HTML, CSS & JavaScript.",
      "footer.back": "Back to top ↑"
    }
  };

  var STORAGE_LANG = "afs-lang";
  var STORAGE_THEME = "afs-theme";
  var root = document.documentElement;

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
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    items.forEach(function (el) { io.observe(el); });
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
    var original = null;

    function getText(key, fallback) {
      var lang = root.getAttribute("data-lang") || "id";
      var dict = I18N[lang] || I18N.id;
      return dict[key] || fallback;
    }

    btn.addEventListener("click", function () {
      var email = btn.getAttribute("data-email") || "";
      var done = function () {
        if (original === null) original = btn.textContent;
        btn.textContent = getText("contact.copied", "Copied!");
        setTimeout(function () { btn.textContent = getText("contact.copy", original); }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(function () { fallback(email, done); });
      } else {
        fallback(email, done);
      }
    });

    function fallback(text, cb) {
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

    document.addEventListener("languagechange", function () {
      btn.textContent = getText("contact.copy", btn.textContent);
    });
  }

  /* ---------------- Footer year (optional hook) ---------------- */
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
    initLanguage();
    initTheme();
    initMenu();
    initReveal();
    initActiveNav();
    initCopyEmail();
    initYear();
  });
})();
