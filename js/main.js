/* ============================================================================
   3sixty — main.js
   Minimal, progressive-enhancement JS. No inline handlers (strict CSP).
   Handles: header scroll state, mobile menu, dropdown (touch/keyboard),
   sticky book bar, scroll reveal, footer year.
   ============================================================================ */
(function () {
  "use strict";

  var doc = document;
  var body = doc.body;

  /* --- Header: condense on scroll ----------------------------------------- */
  var header = doc.querySelector("[data-header]");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* --- Mobile menu -------------------------------------------------------- */
  var toggle = doc.querySelector("[data-menu-toggle]");
  var menu = doc.querySelector("[data-mobile-menu]");
  var closeBtn = doc.querySelector("[data-menu-close]");

  function openMenu() {
    if (!menu) return;
    menu.classList.add("is-open");
    body.classList.add("no-scroll");
    toggle && toggle.setAttribute("aria-expanded", "true");
    var first = menu.querySelector("a, button");
    first && first.focus();
    doc.addEventListener("keydown", onEsc);
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("is-open");
    body.classList.remove("no-scroll");
    toggle && toggle.setAttribute("aria-expanded", "false");
    toggle && toggle.focus();
    doc.removeEventListener("keydown", onEsc);
  }
  function onEsc(e) { if (e.key === "Escape") closeMenu(); }

  toggle && toggle.addEventListener("click", function () {
    menu && menu.classList.contains("is-open") ? closeMenu() : openMenu();
  });
  closeBtn && closeBtn.addEventListener("click", closeMenu);
  // close when a mobile link is chosen
  menu && menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });

  /* --- Desktop dropdown: keyboard/touch toggle ---------------------------- */
  doc.querySelectorAll("[data-dropdown-toggle]").forEach(function (btn) {
    var list = btn.parentElement.querySelector(".nav__dropdown");
    if (!list) return;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = list.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    doc.addEventListener("click", function (e) {
      if (!btn.parentElement.contains(e.target)) {
        list.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* --- Sticky Book bar: reveal after hero --------------------------------- */
  var bar = doc.querySelector("[data-book-bar]");
  var sentinel = doc.querySelector("[data-hero]");
  if (bar && sentinel && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("is-visible", !entries[0].isIntersecting);
    }, { threshold: 0 }).observe(sentinel);
  } else if (bar) {
    bar.classList.add("is-visible");
  }

  /* --- Scroll reveal ------------------------------------------------------ */
  var reveals = doc.querySelectorAll(".ds-reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* --- Footer year -------------------------------------------------------- */
  var yearEl = doc.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* --- FAQ accordion -------------------------------------------------------- */
  doc.querySelectorAll(".faq__item").forEach(function (item) {
    var btn = item.querySelector(".faq__q");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* --- Service jump nav: highlight active section on scroll ---------------- */
  var jumpLinks = doc.querySelectorAll(".service-jump__link");
  if (jumpLinks.length && "IntersectionObserver" in window) {
    var sections = Array.prototype.map.call(jumpLinks, function (a) {
      return doc.getElementById(a.getAttribute("href").slice(1));
    }).filter(Boolean);

    var setActive = function (id) {
      jumpLinks.forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
      });
    };

    var jumpObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-40% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (sec) { jumpObserver.observe(sec); });
  }
})();
