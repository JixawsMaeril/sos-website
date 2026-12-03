/**
 * SOS Product Detail Modal Controller
 * ---------------------------------------------------------------------------
 * Mengelola modal detail produk (PRD FR-05 & DesignSystem Section 6.4):
 * - Aksesibel (role="dialog", aria-modal, focus trap, restore focus)
 * - Penutupan lewat tombol Close, tombol Escape, atau klik backdrop
 * - Kunci scroll latar saat modal terbuka
 * - Galeri multi-gambar & opsi ukuran (jika produk memilikinya)
 */
(function () {
  "use strict";

  var modalEl = null;
  var panelEl = null;
  var closeBtn = null;
  var mainImgEl = null;
  var thumbsEl = null;
  var badgesEl = null;
  var titleEl = null;
  var priceEl = null;
  var descEl = null;
  var sizesWrapEl = null;
  var sizeOptionsEl = null;
  var orderNowBtn = null;
  var noticeEl = null;

  var activeProduct = null;
  var selectedSize = null;
  var lastFocusedEl = null;
  var isInitialized = false;

  function getFocusableElements() {
    if (!panelEl) return [];
    var selector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.prototype.slice
      .call(panelEl.querySelectorAll(selector))
      .filter(function (el) {
        return el.offsetParent !== null;
      });
  }

  function updateOrderActions() {
    if (noticeEl) {
      noticeEl.classList.add("hidden");
      noticeEl.textContent = "";
    }
  }

  function renderImages(product) {
    var images =
      Array.isArray(product.images) && product.images.length > 0
        ? product.images
        : [];

    mainImgEl.src = images[0] || "";
    mainImgEl.alt = product.name;
    thumbsEl.innerHTML = "";

    if (images.length <= 1) {
      thumbsEl.classList.add("hidden");
      return;
    }

    thumbsEl.classList.remove("hidden");

    images.forEach(function (src, index) {
      var thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className =
        "w-14 h-14 shrink-0 overflow-hidden rounded-[2px] border transition-colors " +
        (index === 0
          ? "border-sos"
          : "border-subtle hover:border-ink/60");
      thumbBtn.setAttribute(
        "aria-label",
        "Tampilkan gambar " + (index + 1) + " untuk " + product.name
      );
      thumbBtn.setAttribute("aria-pressed", index === 0 ? "true" : "false");

      var thumbImg = document.createElement("img");
      thumbImg.src = src;
      thumbImg.alt = "";
      thumbImg.className = "w-full h-full object-cover";
      thumbBtn.appendChild(thumbImg);

      thumbBtn.addEventListener("click", function () {
        mainImgEl.src = src;
        Array.prototype.forEach.call(thumbsEl.children, function (btn, idx) {
          var isCurrent = idx === index;
          btn.classList.toggle("border-sos", isCurrent);
          btn.classList.toggle("border-subtle", !isCurrent);
          btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
        });
      });

      thumbsEl.appendChild(thumbBtn);
    });
  }

  function renderBadges(product) {
    badgesEl.innerHTML = "";

    if (product.isPlaceholder) {
      var sampleBadge = document.createElement("span");
      sampleBadge.className =
        "text-[10px] font-semibold uppercase tracking-[0.14em] px-2 py-0.5 bg-elevated border border-subtle text-muted rounded-[2px]";
      sampleBadge.textContent = "Sample Placeholder";
      badgesEl.appendChild(sampleBadge);
    }

    if (product.batch) {
      var batchBadge = document.createElement("span");
      batchBadge.className =
        "text-[10px] font-semibold uppercase tracking-[0.14em] px-2 py-0.5 bg-ground border border-subtle text-ink rounded-[2px]";
      batchBadge.textContent = product.batch;
      badgesEl.appendChild(batchBadge);
    }

    // Hanya tampilkan status ketersediaan jika benar-benar diisi/terverifikasi
    if (product.availability) {
      var availBadge = document.createElement("span");
      availBadge.className =
        "text-[10px] font-semibold uppercase tracking-[0.14em] px-2 py-0.5 bg-sos text-ink rounded-[2px]";
      availBadge.textContent = product.availability;
      badgesEl.appendChild(availBadge);
    }
  }

  function renderSizes(product) {
    sizeOptionsEl.innerHTML = "";
    var sizes = Array.isArray(product.sizeOptions) ? product.sizeOptions : [];

    if (sizes.length === 0) {
      sizesWrapEl.classList.add("hidden");
      selectedSize = null;
      return;
    }

    sizesWrapEl.classList.remove("hidden");
    selectedSize = sizes[0];

    sizes.forEach(function (sizeLabel, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", index === 0 ? "true" : "false");
      btn.className =
        "relative sos-btn-shine min-w-[44px] min-h-[44px] px-3.5 text-xs font-semibold uppercase tracking-[0.1em] border rounded-[2px] transition-all duration-200 hover:-translate-y-0.5 " +
        (index === 0
          ? "bg-ink text-ground border-ink"
          : "bg-ground text-ink border-subtle hover:border-ink/70");
      btn.textContent = sizeLabel;

      btn.addEventListener("click", function () {
        selectedSize = sizeLabel;
        Array.prototype.forEach.call(sizeOptionsEl.children, function (el, idx) {
          var isSelected = idx === index;
          el.setAttribute("aria-checked", isSelected ? "true" : "false");
          el.classList.toggle("bg-ink", isSelected);
          el.classList.toggle("text-ground", isSelected);
          el.classList.toggle("border-ink", isSelected);
          el.classList.toggle("bg-ground", !isSelected);
          el.classList.toggle("text-ink", !isSelected);
          el.classList.toggle("border-subtle", !isSelected);
        });
        updateOrderActions();
      });

      sizeOptionsEl.appendChild(btn);
    });
  }

  function open(productId, triggerEl) {
    if (!isInitialized) init();
    var products = Array.isArray(window.SOS_PRODUCTS) ? window.SOS_PRODUCTS : [];
    var product = products.find(function (item) {
      return item.id === productId;
    });

    if (!product || !modalEl) return;

    activeProduct = product;
    lastFocusedEl = triggerEl || document.activeElement;

    renderImages(product);
    renderBadges(product);
    titleEl.textContent = product.name;
    if (typeof product.price === "number" && !Number.isNaN(product.price)) {
      priceEl.textContent = window.SOS_ORDERING.formatIDR(product.price);
      priceEl.classList.remove("hidden");
    } else {
      priceEl.textContent = "";
      priceEl.classList.add("hidden");
    }
    descEl.textContent =
      product.description || "Informasi detail produk tersedia melalui admin SOS.";
    renderSizes(product);
    updateOrderActions();

    modalEl.classList.remove("hidden");
    modalEl.classList.add("is-entering");
    document.body.classList.add("modal-open");

    window.requestAnimationFrame(function () {
      modalEl.classList.remove("is-entering");
      if (closeBtn) {
        closeBtn.focus();
      }
    });
  }

  function close(options) {
    if (!modalEl || modalEl.classList.contains("hidden")) return;

    var shouldRestoreFocus = !options || options.restoreFocus !== false;

    modalEl.classList.add("hidden");
    document.body.classList.remove("modal-open");
    activeProduct = null;
    selectedSize = null;

    if (
      shouldRestoreFocus &&
      lastFocusedEl &&
      typeof lastFocusedEl.focus === "function" &&
      document.contains(lastFocusedEl)
    ) {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  function handleKeyDown(event) {
    if (!modalEl || modalEl.classList.contains("hidden")) return;

    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }

    if (event.key === "Tab") {
      var focusables = getFocusableElements();
      if (focusables.length === 0) return;

      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function init() {
    if (isInitialized) return;

    modalEl = document.getElementById("product-modal");
    panelEl = document.getElementById("product-modal-panel");
    closeBtn = document.getElementById("modal-close-btn");
    mainImgEl = document.getElementById("modal-main-image");
    thumbsEl = document.getElementById("modal-thumbnails");
    badgesEl = document.getElementById("modal-badges");
    titleEl = document.getElementById("modal-product-title");
    priceEl = document.getElementById("modal-product-price");
    descEl = document.getElementById("modal-product-description");
    sizesWrapEl = document.getElementById("modal-sizes-wrapper");
    sizeOptionsEl = document.getElementById("modal-size-options");
    orderNowBtn = document.getElementById("modal-order-now");
    noticeEl = document.getElementById("modal-order-notice");

    if (!modalEl || !panelEl) return;

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        close();
      });
    }

    if (orderNowBtn) {
      orderNowBtn.addEventListener("click", function (event) {
        event.preventDefault();
        close({ restoreFocus: false });

        var orderSection = document.getElementById("order-now");
        var prefersReduced =
          window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (orderSection) {
          orderSection.scrollIntoView({
            behavior: prefersReduced ? "auto" : "smooth",
            block: "start",
          });
        }

        var igTarget = document.getElementById("order-ig-general");
        if (igTarget && typeof igTarget.focus === "function") {
          try {
            igTarget.focus({ preventScroll: true });
          } catch (e) {
            // Fallback for older browsers
          }
        }
      });
    }

    modalEl.addEventListener("click", function (event) {
      if (event.target === modalEl) {
        close();
      }
    });

    document.addEventListener("keydown", handleKeyDown);
    isInitialized = true;
  }

  window.SOS_MODAL = {
    init: init,
    open: open,
    close: close,
  };
})();
