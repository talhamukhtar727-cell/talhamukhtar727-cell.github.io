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

  /* Hide missing images instead of showing file paths to visitors. */
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    function hideMissing() {
      var fig = img.closest("figure");
      if (!fig) return;
      fig.hidden = true;
      fig.removeAttribute("tabindex");
      var parent = fig.parentElement;
      if (parent.classList.contains("split-media") || parent.classList.contains("fc-media")) {
        if (!parent.querySelector("figure:not([hidden])")) {
          parent.hidden = true;
          parent.parentElement.classList.add("no-media");
        }
      }
      if (fig.classList.contains("hero-photo")) {
        var caption = fig.nextElementSibling;
        if (caption && caption.classList.contains("hero-photo-caption")) caption.hidden = true;
      }
    }
    img.addEventListener("error", hideMissing);
    if (img.complete && img.naturalWidth === 0) hideMissing();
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
      if (trigger.hidden) return;
      trigger.setAttribute("tabindex", "0");
      trigger.setAttribute("role", "button");
      trigger.setAttribute("aria-label", "Enlarge image");
      function activate() {
        // don't try to enlarge a placeholder that failed to load
        if (!img || trigger.hidden || !img.complete || !img.naturalWidth) return;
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
