/* ============================================================
   main.js — Portfolio interactions, filtering & i18n
   Updated: August 2026
   ============================================================ */

(function () {
  "use strict";

  /* ─── Cache DOM references ─── */
  const html        = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const navbar      = document.getElementById("navbar");
  const menuToggle  = document.getElementById("menuToggle");
  const navLinks    = document.getElementById("navLinks");

  /* ============ THEME TOGGLE ============ */
  const savedTheme = localStorage.getItem("theme") || "light";
  if (savedTheme === "dark") {
    html.setAttribute("data-theme", "dark");
    if (themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    if (themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = html.getAttribute("data-theme") === "dark";
      if (isDark) {
        html.removeAttribute("data-theme");
        localStorage.setItem("theme", "light");
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
      } else {
        html.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
      }
    });
  }

  /* ============ LANGUAGE SWITCHER ============ */
  let currentLang = "fr";

  window.setLang = function (lang, btn) {
    currentLang = lang;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    // Highlight active button
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");

    // Apply translations
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (typeof i18n !== 'undefined' && i18n[lang] && i18n[lang][key] !== undefined) {
        el.innerHTML = i18n[lang][key];
      }
    });
  };

  /* ============ NAVBAR SCROLL ============ */
  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    }, { passive: true });
  }

  /* ============ MOBILE MENU ============ */
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  /* ============ SCROLL REVEAL ============ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  /* ============ LANGUAGE BARS ANIMATION ============ */
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".lang-bar-fill").forEach(fill => {
          fill.style.width = (parseFloat(fill.dataset.width) * 100) + "%";
          fill.classList.add("animate");
        });
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll(".lang-skills").forEach(el => barObserver.observe(el));

  document.querySelectorAll(".lang-bar-fill").forEach(fill => {
    fill.style.width = (parseFloat(fill.dataset.width) * 100) + "%";
  });

  /* ============ PROJECT CARD GLOW ============ */
  window.cardGlow = function (e, card) {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", ((e.clientX - rect.left) / rect.width * 100) + "%");
    card.style.setProperty("--my", ((e.clientY - rect.top) / rect.height * 100) + "%");
  };

  /* ============ PROJECT CATEGORY FILTERING ============ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card[data-category]");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const cat = card.dataset.category;
        if (filter === "all" || cat.includes(filter)) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  /* ============ TOAST NOTIFICATION ============ */
  window.showToast = function (message) {
    let container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${message}</span>`;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add("show");
    });

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  /* ============ QUICK COPY EMAIL ============ */
  window.copyEmail = function (email) {
    const textToCopy = email || "bahae.elassaoui@gmail.com";
    navigator.clipboard.writeText(textToCopy).then(() => {
      const msg = currentLang === "ar" ? "تم نسخ البريد الإلكتروني بنجاح!" : currentLang === "en" ? "Email copied to clipboard!" : "Email copié dans le presse-papier !";
      window.showToast(msg);
    }).catch(err => {
      console.error("Copy failed", err);
    });
  };

  /* ============ SMOOTH ANCHOR SCROLL ============ */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const href = a.getAttribute("href");
      if (href && href !== "#") {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
})();
