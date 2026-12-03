/**
 * SOS Main Application Bootstrap
 * ---------------------------------------------------------------------------
 * Menginisialisasi katalog, modal, navigasi sticky & mobile menu, tautan
 * kontak/pemesanan resmi, dan animasi reveal yang menghormati reduced-motion.
 */
(function () {
  "use strict";

  function syncPlaceholderIndicators() {
    var config = window.SOS_CONFIG || {};
    var isPlaceholder = Boolean(config.isPlaceholderMode);

    var footerNote = document.getElementById("footer-placeholder-note");
    var tags = document.querySelectorAll(".placeholder-tag");

    if (!isPlaceholder) {
      if (footerNote) footerNote.classList.add("hidden");
      Array.prototype.forEach.call(tags, function (el) {
        el.classList.add("hidden");
      });
    }
  }

  function renderContactAndFooter() {
    var config = window.SOS_CONFIG || {};
    var contact = config.contact || {};
    var ordering = window.SOS_ORDERING;

    var igGeneral = document.getElementById("order-ig-general");
    var igLabel = document.getElementById("order-ig-label");
    var orderNotice = document.getElementById("order-config-notice");

    if (igLabel && contact.instagramHandle) {
      igLabel.textContent = contact.instagramHandle;
    }

    if (ordering) {
      ordering.applyOrderingLink(igGeneral, {
        channel: "instagram",
        noticeEl: orderNotice,
      });
    }

    // Footer social links
    var footerSocial = document.getElementById("footer-social-links");
    if (footerSocial) {
      footerSocial.innerHTML = "";
      var igLinkUrl = ordering ? ordering.getInstagramUrl() : null;

      if (igLinkUrl) {
        var igFooter = document.createElement("a");
        igFooter.href = igLinkUrl;
        igFooter.target = "_blank";
        igFooter.rel = "noopener noreferrer";
        igFooter.className = "text-muted hover:text-ink transition-colors py-1";
        igFooter.textContent = "Instagram";
        footerSocial.appendChild(igFooter);
      } else {
        footerSocial.classList.add("hidden");
      }
    }
  }

  function setupMobileMenu() {
    var toggleBtn = document.getElementById("mobile-menu-toggle");
    var menuEl = document.getElementById("mobile-menu");
    var iconOpen = document.getElementById("menu-icon-open");
    var iconClose = document.getElementById("menu-icon-close");

    if (!toggleBtn || !menuEl) return;

    function setMenuState(isOpen) {
      menuEl.classList.toggle("hidden", !isOpen);
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggleBtn.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
      );

      if (iconOpen && iconClose) {
        iconOpen.classList.toggle("hidden", isOpen);
        iconClose.classList.toggle("hidden", !isOpen);
      }
    }

    toggleBtn.addEventListener("click", function () {
      var currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuState(!currentlyOpen);
    });

    var mobileLinks = menuEl.querySelectorAll(".mobile-nav-link");
    Array.prototype.forEach.call(mobileLinks, function (link) {
      link.addEventListener("click", function () {
        setMenuState(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        toggleBtn.getAttribute("aria-expanded") === "true"
      ) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && toggleBtn.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
      }
    });
  }

  function setupActiveNavTracking() {
    if (!("IntersectionObserver" in window)) return;

    var navLinks = document.querySelectorAll("[data-nav-link]");
    var sections = ["home", "about", "collection", "order-now"]
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    if (navLinks.length === 0 || sections.length === 0) return;

    function setActive(sectionId) {
      Array.prototype.forEach.call(navLinks, function (link) {
        var match = link.getAttribute("data-nav-link") === sectionId;
        link.classList.toggle("is-active", match);
      });
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0.01,
      }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  function setupSubtleReveal() {
    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      return;
    }

    var revealEls = document.querySelectorAll(".reveal");
    if (revealEls.length === 0) return;

    document.documentElement.classList.add("js-reveal-ready");

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -60px 0px",
        threshold: 0.08,
      }
    );

    Array.prototype.forEach.call(revealEls, function (el) {
      observer.observe(el);
    });
  }

  function setupButtonShine() {
    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    var selector =
      ".btn-sos-primary, .btn-sos-secondary, .btn-sos-light, .btn-whatsapp-editorial, .btn-instagram-editorial, .catalog-arrow, .sos-btn-shine";

    function clearShine(btn) {
      if (!btn) return;
      if (btn._shineTimer) {
        window.clearTimeout(btn._shineTimer);
        btn._shineTimer = null;
      }
      btn.classList.remove("is-shining");
    }

    function triggerShine(btn) {
      if (!btn || btn.classList.contains("is-shining")) return;
      btn.classList.add("is-shining");
      btn._shineTimer = window.setTimeout(function () {
        clearShine(btn);
      }, 740);
    }

    document.addEventListener("mouseover", function (event) {
      var btn =
        event.target && event.target.closest
          ? event.target.closest(selector)
          : null;
      if (!btn || btn.contains(event.relatedTarget)) return;
      triggerShine(btn);
    });

    document.addEventListener("focusin", function (event) {
      var btn =
        event.target && event.target.closest
          ? event.target.closest(selector)
          : null;
      if (!btn) return;
      triggerShine(btn);
    });

    document.addEventListener("animationend", function (event) {
      if (event.animationName !== "sos-shine-sweep") return;
      var btn =
        event.target && event.target.closest
          ? event.target.closest(selector)
          : null;
      clearShine(btn);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncPlaceholderIndicators();

    if (window.SOS_CATALOG) {
      window.SOS_CATALOG.renderCatalog();
    }

    if (window.SOS_MODAL) {
      window.SOS_MODAL.init();
    }

    renderContactAndFooter();
    setupMobileMenu();
    setupActiveNavTracking();
    setupSubtleReveal();
    setupButtonShine();

    var yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  });
})();
