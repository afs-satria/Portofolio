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
  function motionAllowed() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    return !reduce && !!fine;
  }

  /* 1. Cursor follower — a chunky neubrutalist dot that trails the pointer. */
  function initCursorFollower() {
    if (!motionAllowed() || !document.body) return;
    if (document.querySelector(".cursor-follower")) return;

    var dot = document.createElement("div");
    dot.className = "cursor-follower";
    dot.setAttribute("aria-hidden", "true");
    document.body.appendChild(dot);

    var targetX = window.innerWidth / 2, targetY = window.innerHeight / 2;
    var curX = targetX, curY = targetY;
    var rafId = null;
    var active = false, down = false;
    var curScale = 1;
    var activeSelector = "a, button, .chip, .tag-list li, .sticker, .skill-card, .project-card, .cert-card, .edu-card, .facts-card, .timeline-body, .award";

    function targetScale() {
      if (active) return down ? 1.6 : 2.2;
      return down ? 0.7 : 1;
    }

    function onMove(e) {
      targetX = e.clientX;
      targetY = e.clientY;
      dot.classList.add("is-visible");
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function tick() {
      rafId = null;
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      curScale += (targetScale() - curScale) * 0.22;
      dot.style.transform =
        "translate3d(" + curX.toFixed(2) + "px," + curY.toFixed(2) + "px,0) scale(" + curScale.toFixed(3) + ")";
      var settled = Math.abs(targetX - curX) < 0.4 && Math.abs(targetY - curY) < 0.4 &&
                    Math.abs(targetScale() - curScale) < 0.01;
      if (!settled) rafId = requestAnimationFrame(tick);
    }

    function kick() { if (!rafId) rafId = requestAnimationFrame(tick); }

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", function (e) {
      var on = !!(e.target.closest && e.target.closest(activeSelector));
      if (on === active) return;
      active = on;
      dot.classList.toggle("is-active", on);
      kick();
    }, { passive: true });
    document.addEventListener("pointerdown", function () { down = true; kick(); }, { passive: true });
    document.addEventListener("pointerup", function () { down = false; kick(); }, { passive: true });
    document.documentElement.addEventListener("pointerleave", function () {
      active = false; down = false;
      dot.classList.remove("is-visible", "is-active");
    }, { passive: true });
    window.addEventListener("blur", function () {
      active = false; down = false;
      dot.classList.remove("is-visible", "is-active");
    });
  }

  /* 2. Magnetic buttons & chips — element leans toward the pointer. */
  function initMagnetic() {
    if (!motionAllowed()) return;

    var selector = ".btn, .chip, .social-link";
    var strength = 0.28;

    function attach(el) {
      if (el.dataset.magnetic === "1") return;
      if (el.closest && el.closest(".site-header")) return; // keep header controls steady
      el.dataset.magnetic = "1";
      el.classList.add("magnetic");

      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2);
        var dy = e.clientY - (r.top + r.height / 2);
        var max = 9;
        el.style.translate =
          Math.max(-max, Math.min(max, dx * strength)).toFixed(2) + "px " +
          Math.max(-max, Math.min(max, dy * strength)).toFixed(2) + "px";
      });
      el.addEventListener("pointerleave", function () {
        el.style.translate = "";
      });
    }

    document.querySelectorAll(selector).forEach(attach);

    /* Re-attach to elements rendered later (language switch re-renders content). */
    document.addEventListener("languagechange", function () {
      document.querySelectorAll(selector).forEach(attach);
    });
  }

  /* 3. 3D tilt + dynamic hard shadow on cards. */
  function initTilt() {
    if (!motionAllowed()) return;

    var selector = ".project-card, .cert-card, .skill-card";
    var maxTilt = 6;

    function attach(el) {
      if (el.dataset.tilt === "1") return;
      el.dataset.tilt = "1";
      el.classList.add("tilt");

      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;   // -0.5 .. 0.5
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", (px * maxTilt).toFixed(2) + "deg");
        el.style.setProperty("--rx", (-py * maxTilt).toFixed(2) + "deg");
        /* shadow shifts opposite to the tilt so the card feels lifted */
        el.style.setProperty("--sx", (-px * 8).toFixed(2) + "px");
        el.style.setProperty("--sy", (-py * 8).toFixed(2) + "px");
        el.classList.add("is-tilting");
      });
      el.addEventListener("pointerleave", function () {
        el.style.removeProperty("--rx");
        el.style.removeProperty("--ry");
        el.style.removeProperty("--sx");
        el.style.removeProperty("--sy");
        el.classList.remove("is-tilting");
      });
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
    initYear();
    initCursorFollower();
    initMagnetic();
    initTilt();
  });
})();
