/**
 * SOS Catalog Carousel & Editorial Gallery Renderer
 * ---------------------------------------------------------------------------
 * Merender kartu produk dari window.SOS_PRODUCTS sebagai centered carousel
 * dengan kartu kiri-kanan pudar, tombol panah, swipe, dan keyboard arrow,
 * serta merender galeri editorial dari window.SOS_CONFIG.editorialGallery.
 */
(function () {
  "use strict";

  var activeIndex = 0;
  var slideEls = [];
  var indicatorEls = [];
  var productsList = [];

  function createEl(tag, className, textContent) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof textContent === "string") el.textContent = textContent;
    return el;
  }

  function createProductSlide(product, index) {
    var ordering = window.SOS_ORDERING;
    var primaryImage =
      Array.isArray(product.images) && product.images.length > 0
        ? product.images[0]
        : "";

    var slide = createEl("article", "catalog-slide is-hidden");
    slide.dataset.slideIndex = String(index);

    var trigger = createEl(
      "button",
      "product-card group w-full flex flex-col text-left bg-ground border border-subtle hover:border-ink/60 rounded-[2px] overflow-hidden"
    );
    trigger.type = "button";
    trigger.dataset.productId = product.id;
    trigger.dataset.slideIndex = String(index);
    trigger.setAttribute("aria-label", "Lihat detail " + product.name);

    // 1:1 Image Frame (DesignSystem Section 5.3)
    var mediaWrap = createEl(
      "div",
      "relative w-full aspect-square overflow-hidden bg-elevated border-b border-subtle"
    );

    if (primaryImage) {
      var img = createEl("img", "product-card-img w-full h-full object-contain p-4 sm:p-5");
      img.src = primaryImage;
      img.alt = product.name;
      img.loading = "eager";
      img.decoding = "async";
      mediaWrap.appendChild(img);
    }

    if (product.isPlaceholder) {
      mediaWrap.appendChild(
        createEl(
          "span",
          "absolute top-2.5 left-2.5 bg-ground/90 border border-subtle text-[10px] font-semibold uppercase tracking-[0.14em] text-muted px-2 py-0.5 rounded-[2px]",
          "Sample"
        )
      );
    }

    trigger.appendChild(mediaWrap);

    // Card Content
    var body = createEl(
      "div",
      "w-full p-4 sm:p-5 flex flex-col justify-between gap-3"
    );

    var topMeta = createEl("div");

    if (product.batch || product.availability) {
      var metaRow = createEl("div", "flex flex-wrap items-center gap-1.5 mb-1.5");

      if (product.batch) {
        metaRow.appendChild(
          createEl(
            "span",
            "text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-semibold text-muted",
            product.batch
          )
        );
      }

      if (product.batch && product.availability) {
        metaRow.appendChild(createEl("span", "text-subtle text-[10px]", "/"));
      }

      if (product.availability) {
        metaRow.appendChild(
          createEl(
            "span",
            "text-[10px] sm:text-[11px] uppercase tracking-[0.12em] font-semibold text-sos",
            product.availability
          )
        );
      }

      topMeta.appendChild(metaRow);
    }

    var title = createEl(
      "h3",
      "text-base sm:text-lg lg:text-xl font-semibold text-ink leading-snug group-hover:text-white transition-colors",
      product.name
    );
    topMeta.appendChild(title);

    if (product.description) {
      topMeta.appendChild(
        createEl(
          "p",
          "mt-1 text-xs sm:text-sm text-muted truncate",
          product.description
        )
      );
    }

    body.appendChild(topMeta);

    var hasPrice = typeof product.price === "number" && !Number.isNaN(product.price);
    var bottomRow = createEl(
      "div",
      "pt-2.5 border-t border-subtle/60 flex items-center gap-2 " +
        (hasPrice ? "justify-between" : "justify-end")
    );

    if (hasPrice) {
      bottomRow.appendChild(
        createEl(
          "span",
          "text-sm sm:text-base font-semibold text-ink",
          ordering.formatIDR(product.price)
        )
      );
    }

    bottomRow.appendChild(
      createEl(
        "span",
        "text-[11px] sm:text-xs uppercase tracking-[0.14em] font-semibold text-sos group-hover:translate-x-0.5 transition-transform",
        "Detail →"
      )
    );

    body.appendChild(bottomRow);
    trigger.appendChild(body);
    slide.appendChild(trigger);

    return slide;
  }

  function updateCarouselPositions() {
    var total = slideEls.length;
    if (total === 0) return;

    var prevIndex = (activeIndex - 1 + total) % total;
    var nextIndex = (activeIndex + 1) % total;

    slideEls.forEach(function (slide, idx) {
      slide.classList.remove("is-center", "is-prev", "is-next", "is-hidden");

      var btn = slide.querySelector("button[data-product-id]");
      var product = productsList[idx];

      if (idx === activeIndex) {
        slide.classList.add("is-center");
        slide.setAttribute("aria-hidden", "false");
        if (btn && product) {
          btn.tabIndex = 0;
          btn.setAttribute("aria-label", "Lihat detail " + product.name);
        }
      } else if (total > 1 && idx === prevIndex) {
        slide.classList.add("is-prev");
        slide.setAttribute("aria-hidden", "false");
        if (btn && product) {
          btn.tabIndex = 0;
          btn.setAttribute("aria-label", "Geser ke " + product.name);
        }
      } else if (total > 2 && idx === nextIndex) {
        slide.classList.add("is-next");
        slide.setAttribute("aria-hidden", "false");
        if (btn && product) {
          btn.tabIndex = 0;
          btn.setAttribute("aria-label", "Geser ke " + product.name);
        }
      } else {
        slide.classList.add("is-hidden");
        slide.setAttribute("aria-hidden", "true");
        if (btn) {
          btn.tabIndex = -1;
        }
      }
    });

    indicatorEls.forEach(function (dot, idx) {
      var isCurrent = idx === activeIndex;
      dot.setAttribute("aria-current", isCurrent ? "true" : "false");
      dot.classList.toggle("bg-sos", isCurrent);
      dot.classList.toggle("text-ink", isCurrent);
      dot.classList.toggle("border-sos", isCurrent);
      dot.classList.toggle("bg-ground", !isCurrent);
      dot.classList.toggle("text-muted", !isCurrent);
      dot.classList.toggle("border-subtle", !isCurrent);
    });
  }

  function setActiveIndex(newIndex) {
    var total = slideEls.length;
    if (total === 0) return;
    activeIndex = ((newIndex % total) + total) % total;
    updateCarouselPositions();
  }

  function renderIndicators(products) {
    var indicatorsWrap = document.getElementById("catalog-indicators");
    if (!indicatorsWrap) return;

    indicatorsWrap.innerHTML = "";
    indicatorEls = [];

    if (products.length <= 1) {
      indicatorsWrap.classList.add("hidden");
      return;
    }

    indicatorsWrap.classList.remove("hidden");

    products.forEach(function (product, idx) {
      var shortCode = product.name.replace(/^Edisi\s+/i, "");
      var btn = createEl(
        "button",
        "relative sos-btn-shine min-h-[36px] min-w-[44px] px-3 text-[11px] font-semibold uppercase tracking-[0.14em] border rounded-[2px] transition-all duration-200 hover:-translate-y-0.5",
        shortCode
      );
      btn.type = "button";
      btn.setAttribute("aria-label", "Tampilkan " + product.name);
      btn.addEventListener("click", function () {
        setActiveIndex(idx);
      });
      indicatorEls.push(btn);
      indicatorsWrap.appendChild(btn);
    });
  }

  function renderCatalog() {
    var stage = document.getElementById("product-grid");
    var prevBtn = document.getElementById("catalog-prev");
    var nextBtn = document.getElementById("catalog-next");
    var carouselEl = document.getElementById("catalog-carousel");

    if (!stage) return;

    productsList = Array.isArray(window.SOS_PRODUCTS) ? window.SOS_PRODUCTS : [];
    stage.innerHTML = "";
    slideEls = [];
    activeIndex = 0;

    if (productsList.length === 0) {
      stage.appendChild(
        createEl(
          "p",
          "text-sm text-muted border border-subtle p-6 bg-ground text-center",
          "Belum ada produk yang dikonfigurasi pada katalog saat ini."
        )
      );
      if (prevBtn) prevBtn.classList.add("hidden");
      if (nextBtn) nextBtn.classList.add("hidden");
      return;
    }

    var fragment = document.createDocumentFragment();
    productsList.forEach(function (product, idx) {
      var slide = createProductSlide(product, idx);
      slideEls.push(slide);
      fragment.appendChild(slide);
    });
    stage.appendChild(fragment);

    renderIndicators(productsList);
    updateCarouselPositions();

    // Klik kartu tengah -> buka modal; klik kartu samping pudar -> geser ke tengah
    stage.addEventListener("click", function (event) {
      var btn = event.target.closest("button[data-product-id]");
      if (!btn) return;

      var idx = Number(btn.dataset.slideIndex);
      if (idx !== activeIndex) {
        setActiveIndex(idx);
        return;
      }

      if (window.SOS_MODAL && typeof window.SOS_MODAL.open === "function") {
        window.SOS_MODAL.open(btn.dataset.productId, btn);
      }
    });

    if (prevBtn) {
      prevBtn.classList.toggle("hidden", productsList.length <= 1);
      prevBtn.addEventListener("click", function () {
        setActiveIndex(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.classList.toggle("hidden", productsList.length <= 1);
      nextBtn.addEventListener("click", function () {
        setActiveIndex(activeIndex + 1);
      });
    }

    // Keyboard arrow support inside carousel
    if (carouselEl) {
      carouselEl.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          setActiveIndex(activeIndex - 1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          setActiveIndex(activeIndex + 1);
        }
      });

      // Touch swipe support for mobile
      var touchStartX = 0;
      var touchStartY = 0;

      stage.addEventListener(
        "touchstart",
        function (event) {
          if (event.touches.length !== 1) return;
          touchStartX = event.touches[0].clientX;
          touchStartY = event.touches[0].clientY;
        },
        { passive: true }
      );

      stage.addEventListener(
        "touchend",
        function (event) {
          if (event.changedTouches.length !== 1) return;
          var dx = event.changedTouches[0].clientX - touchStartX;
          var dy = event.changedTouches[0].clientY - touchStartY;

          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) {
              setActiveIndex(activeIndex + 1);
            } else {
              setActiveIndex(activeIndex - 1);
            }
          }
        },
        { passive: true }
      );
    }
  }

  window.SOS_CATALOG = {
    renderCatalog: renderCatalog,
  };
})();
