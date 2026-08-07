/* ==========================================================================
   TALHA MUKHTAR — RESEARCH PORTFOLIO
   Shared behaviour for every page. Vanilla JS, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    // close mobile nav after a link is chosen
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- active nav link (matches current filename) ---------- */
  (function highlightActive() {
    var path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === path) {
        a.setAttribute("aria-current", "page");
      }
    });
  })();

  /* ---------- image fallback system ----------
     Any <img data-fallback> that fails to load (because the real photo
     hasn't been added yet) reveals a sibling .fig-fallback placeholder
     instead of a broken-image icon. Once a real file is dropped in at the
     documented path, it will load normally and the placeholder never shows. */
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    var fallback = img.parentElement.querySelector(".fig-fallback");
    if (!fallback) return;
    img.addEventListener("error", function () {
      img.style.display = "none";
      fallback.classList.add("show");
    });
    // handle images that are already broken by the time JS runs
    if (img.complete && img.naturalWidth === 0) {
      img.style.display = "none";
      fallback.classList.add("show");
    }
  });

  /* ---------- scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---------- lightbox for figure enlargement ---------- */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbImg = lightbox.querySelector("img");
    var lbCaption = lightbox.querySelector(".lightbox-caption");
    var lastTrigger = null;

    function openLightbox(src, alt, caption) {
      if (!src) return;
      lastTrigger = document.activeElement;
      lbImg.src = src;
      lbImg.alt = alt || "";
      lbCaption.textContent = caption || "";
      lightbox.classList.add("open");
      lightbox.querySelector(".lightbox-close").focus();
      document.body.style.overflow = "hidden";
    }
    function closeLightbox() {
      lightbox.classList.remove("open");
      lbImg.src = "";
      document.body.style.overflow = "";
      if (lastTrigger) lastTrigger.focus();
    }

    document.querySelectorAll(".fig-click").forEach(function (trigger) {
      var img = trigger.querySelector("img");
      trigger.setAttribute("tabindex", "0");
      trigger.setAttribute("role", "button");
      trigger.setAttribute("aria-label", "Enlarge image");
      function activate() {
        // don't try to enlarge a placeholder that failed to load
        if (!img || img.style.display === "none") return;
        var caption = trigger.getAttribute("data-caption") || "";
        openLightbox(img.src, img.alt, caption);
      }
      trigger.addEventListener("click", activate);
      trigger.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
  }

  /* ---------- current year in footer ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
