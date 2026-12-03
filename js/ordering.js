/**
 * SOS Ordering & Formatting Utilities
 * ---------------------------------------------------------------------------
 * Menangani pemformatan harga IDR dan pengaitan tautan Instagram resmi
 * dari SOS_CONFIG.
 */
(function () {
  "use strict";

  function formatIDR(amount) {
    if (typeof amount !== "number" || Number.isNaN(amount)) {
      return "";
    }
    return "Rp " + new Intl.NumberFormat("id-ID").format(amount);
  }

  function getInstagramUrl() {
    var config = window.SOS_CONFIG || {};
    var contact = config.contact || {};
    var rawUrl = (contact.instagramUrl || "").trim();

    if (!rawUrl || !/^https?:\/\//i.test(rawUrl)) {
      return null;
    }

    return rawUrl;
  }

  function handleDisabledClick(event) {
    event.preventDefault();
  }

  function applyOrderingLink(anchorEl, options) {
    if (!anchorEl) return;

    var opts = options || {};
    var noticeEl = opts.noticeEl || null;
    var url = getInstagramUrl();

    if (url) {
      anchorEl.href = url;
      anchorEl.target = "_blank";
      anchorEl.rel = "noopener noreferrer";
      anchorEl.removeAttribute("aria-disabled");
      anchorEl.removeEventListener("click", handleDisabledClick);

      if (noticeEl && !noticeEl.dataset.keepVisible) {
        noticeEl.classList.add("hidden");
        noticeEl.textContent = "";
      }
    } else {
      anchorEl.href = "#order-now";
      anchorEl.removeAttribute("target");
      anchorEl.removeAttribute("rel");
      anchorEl.setAttribute("aria-disabled", "true");
      anchorEl.addEventListener("click", handleDisabledClick);

      if (noticeEl) {
        noticeEl.classList.add("hidden");
        noticeEl.textContent = "";
      }
    }
  }

  window.SOS_ORDERING = {
    formatIDR: formatIDR,
    getInstagramUrl: getInstagramUrl,
    applyOrderingLink: applyOrderingLink,
  };
})();
