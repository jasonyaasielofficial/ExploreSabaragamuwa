"use strict";

(function () {
  const THEME_KEY = "es_theme";
  const COLOR_KEY = "es_accent_color";
  const BUCKET_KEY = "es_bucket_list";
  const DEFAULT_COLOR = "#2dd4bf";
  const PRESET_COLORS = [
    { name: "Ceylon Jade", hex: "#2dd4bf" },
    { name: "Ratnapura Sapphire", hex: "#38bdf8" },
    { name: "Ceylon Gold", hex: "#e9c46a" },
    { name: "Waterfall Cyan", hex: "#06b6d4" },
    { name: "Coral Sunset", hex: "#fb7185" }
  ];
  const root = document.documentElement;
  const isSubpage = /\/(destination|package|map|contact)\//.test(window.location.pathname);
  const prefix = isSubpage ? "../" : "";

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const num = parseInt(clean, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function shadeHex(hex, amount) {
    const rgb = hexToRgb(hex);
    const clamp = function (v) { return Math.max(0, Math.min(255, v)); };
    const r = clamp(rgb.r + amount);
    const g = clamp(rgb.g + amount);
    const b = clamp(rgb.b + amount);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  function applyAccentColor(hex) {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex)) hex = DEFAULT_COLOR;
    const rgb = hexToRgb(hex);
    root.style.setProperty("--gold-400", hex);
    root.style.setProperty("--gold-500", shadeHex(hex, -22));
    root.style.setProperty("--gold-600", shadeHex(hex, -45));
    root.style.setProperty("--gold-100", "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",0.16)");
    root.style.setProperty("--border-gold", "rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",0.45)");
    root.style.setProperty("--shadow-gold", "0 10px 28px rgba(" + rgb.r + "," + rgb.g + "," + rgb.b + ",0.28)");
    localStorage.setItem(COLOR_KEY, hex);

    const customInput = document.getElementById("customColorInput");
    if (customInput) customInput.value = hex;
    document.querySelectorAll(".color-swatch").forEach(function (sw) {
      sw.classList.toggle("active", sw.dataset.hex.toLowerCase() === hex.toLowerCase());
    });
  }

  applyAccentColor(localStorage.getItem(COLOR_KEY) || DEFAULT_COLOR);

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      const isDark = theme === "dark";
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.innerHTML = isDark
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  applyTheme(getPreferredTheme());

  // Bucket List state
  function loadBucket() {
    try {
      return JSON.parse(localStorage.getItem(BUCKET_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveBucket(list) {
    localStorage.setItem(BUCKET_KEY, JSON.stringify(list));
  }

  // Inject Theme Toggle + Bucket List Button into header
  const navWrapper = document.querySelector(".nav-wrapper");
  const navToggle = document.querySelector(".nav-toggle");
  let bucketCountEl = null;

  if (navWrapper) {
    const controls = document.createElement("div");
    controls.className = "nav-controls";

    const bucketBtn = document.createElement("button");
    bucketBtn.type = "button";
    bucketBtn.className = "bucket-toggle";
    bucketBtn.id = "bucketToggleBtn";
    bucketBtn.setAttribute("aria-label", "Open saved places bucket list");
    bucketBtn.innerHTML = '<span>♥</span><span class="bucket-label">Saved</span><span class="bucket-count" id="bucketCount">0</span>';

    const themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.id = "themeToggleBtn";
    themeBtn.className = "theme-toggle";
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });

    // Website Colour Picker Control
    const colorWrap = document.createElement("div");
    colorWrap.className = "color-picker-wrap";

    const colorBtn = document.createElement("button");
    colorBtn.type = "button";
    colorBtn.className = "color-toggle";
    colorBtn.setAttribute("aria-label", "Choose website colour");
    colorBtn.setAttribute("title", "Choose your favourite website colour");
    colorBtn.innerHTML = '<span class="color-dot-preview"></span>';

    const popover = document.createElement("div");
    popover.className = "color-popover";
    popover.setAttribute("role", "dialog");
    popover.setAttribute("aria-label", "Website colour picker");
    popover.innerHTML =
      '<div class="color-popover-title">Favourite Website Colour</div>' +
      '<div class="color-swatches"></div>' +
      '<label class="color-custom-row"><span>Custom colour</span><input type="color" id="customColorInput" class="color-custom-input" value="' + (localStorage.getItem(COLOR_KEY) || DEFAULT_COLOR) + '"></label>' +
      '<button type="button" class="color-reset-btn" id="colorResetBtn">Reset to Ceylon Jade</button>';

    const swatchesWrap = popover.querySelector(".color-swatches");
    PRESET_COLORS.forEach(function (preset) {
      const sw = document.createElement("button");
      sw.type = "button";
      sw.className = "color-swatch";
      sw.dataset.hex = preset.hex;
      sw.title = preset.name;
      sw.setAttribute("aria-label", preset.name);
      sw.style.background = preset.hex;
      sw.addEventListener("click", function () {
        applyAccentColor(preset.hex);
      });
      swatchesWrap.appendChild(sw);
    });

    colorBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      popover.classList.toggle("open");
    });

    popover.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    document.addEventListener("click", function () {
      popover.classList.remove("open");
    });

    popover.querySelector("#customColorInput").addEventListener("input", function (e) {
      applyAccentColor(e.target.value);
    });

    popover.querySelector("#colorResetBtn").addEventListener("click", function () {
      applyAccentColor(DEFAULT_COLOR);
    });

    colorWrap.appendChild(colorBtn);
    colorWrap.appendChild(popover);

    controls.appendChild(bucketBtn);
    controls.appendChild(colorWrap);
    controls.appendChild(themeBtn);

    if (navToggle) {
      navWrapper.insertBefore(controls, navToggle);
      controls.appendChild(navToggle);
    } else {
      navWrapper.appendChild(controls);
    }
    bucketCountEl = document.getElementById("bucketCount");
    applyTheme(root.getAttribute("data-theme") || "light");
    applyAccentColor(localStorage.getItem(COLOR_KEY) || DEFAULT_COLOR);
  }

  // Bucket List Slide-Over Drawer
  const overlay = document.createElement("div");
  overlay.className = "bucket-drawer-overlay";
  const drawer = document.createElement("aside");
  drawer.className = "bucket-drawer";
  drawer.setAttribute("aria-label", "Saved destinations bucket list");
  drawer.innerHTML =
    '<div class="bucket-drawer-head">' +
      '<h3>Saved Bucket List</h3>' +
      '<button type="button" class="bucket-close" id="bucketCloseBtn" aria-label="Close bucket list">&times;</button>' +
    '</div>' +
    '<div class="bucket-items" id="bucketItemsList"></div>' +
    '<div class="bucket-drawer-foot">' +
      '<a href="' + prefix + 'package/packages.html" class="btn-gold" style="width:100%;">Plan Budget for These Places &rarr;</a>' +
    '</div>';

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);

  function openDrawer() {
    overlay.classList.add("open");
    drawer.classList.add("open");
  }

  function closeDrawer() {
    overlay.classList.remove("open");
    drawer.classList.remove("open");
  }

  const bucketToggleBtn = document.getElementById("bucketToggleBtn");
  const bucketCloseBtn = document.getElementById("bucketCloseBtn");
  if (bucketToggleBtn) bucketToggleBtn.addEventListener("click", openDrawer);
  if (bucketCloseBtn) bucketCloseBtn.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);

  function renderBucketUI() {
    const list = loadBucket();
    if (bucketCountEl) bucketCountEl.textContent = String(list.length);

    const container = document.getElementById("bucketItemsList");
    if (container) {
      container.innerHTML = "";
      if (list.length === 0) {
        container.innerHTML = '<div class="bucket-empty">Tap the <strong>♡</strong> on any destination card to build your Sabaragamuwa bucket list.</div>';
      } else {
        list.forEach(function (item) {
          const row = document.createElement("div");
          row.className = "bucket-item";
          row.innerHTML =
            '<img src="' + item.image + '" alt="' + item.title + '">' +
            '<div class="bucket-item-info">' +
              '<a href="' + prefix + 'destination/destination.html#' + encodeURIComponent(item.id) + '"><strong>' + item.title + '</strong></a>' +
              '<span>' + item.district + '</span>' +
            '</div>' +
            '<button type="button" class="bucket-remove" aria-label="Remove ' + item.title + '">&times;</button>';

          row.querySelector(".bucket-remove").addEventListener("click", function () {
            const updated = loadBucket().filter(function (x) { return x.id !== item.id; });
            saveBucket(updated);
            renderBucketUI();
            syncCardHearts();
          });
          container.appendChild(row);
        });
      }
    }
  }

  function syncCardHearts() {
    const list = loadBucket();
    document.querySelectorAll(".save-heart-btn").forEach(function (btn) {
      const isSaved = list.some(function (x) { return x.id === btn.dataset.saveId; });
      btn.classList.toggle("saved", isSaved);
      btn.textContent = isSaved ? "♥" : "♡";
      btn.setAttribute("aria-pressed", String(isSaved));
    });
  }

  // Attach Heart Save buttons to destination cards on Home & Destinations pages
  document.querySelectorAll(".destination-card, .dest-card").forEach(function (card) {
    const imgWrap = card.querySelector(".card-image, .dest-card-image-wrap");
    if (!imgWrap) return;

    const titleEl = card.querySelector("h3");
    const imgEl = imgWrap.querySelector("img");
    const badgeEl = imgWrap.querySelector(".district-badge, .location-tag-badge");
    const title = (card.dataset && card.dataset.title) || (titleEl ? titleEl.textContent.trim() : "Destination");
    const id = card.id || title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const imgSrc = imgEl ? imgEl.src : "";
    const district = badgeEl ? badgeEl.textContent.trim() : "Sabaragamuwa";

    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "save-heart-btn";
    heart.dataset.saveId = id;
    heart.setAttribute("aria-label", "Save " + title + " to bucket list");
    heart.textContent = "♡";

    heart.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const current = loadBucket();
      const exists = current.some(function (x) { return x.id === id; });
      const next = exists
        ? current.filter(function (x) { return x.id !== id; })
        : current.concat([{ id: id, title: title, image: imgSrc, district: district }]);
      saveBucket(next);
      renderBucketUI();
      syncCardHearts();
    });

    imgWrap.appendChild(heart);
  });

  renderBucketUI();
  syncCardHearts();

  // Mobile Nav Drawer
  const header = document.querySelector(".top-header");
  const mainNav = document.querySelector(".main-nav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("open", !expanded);
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        mainNav.classList.remove("open");
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (mainNav.classList.contains("open")) {
          navToggle.setAttribute("aria-expanded", "false");
          mainNav.classList.remove("open");
        }
        closeDrawer();
      }
    });
  }

  // Top Scroll Progress Bar
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress-bar";
  progressBar.setAttribute("aria-hidden", "true");
  document.body.prepend(progressBar);

  // Back to Top Button
  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.className = "back-to-top";
  topBtn.setAttribute("aria-label", "Back to top");
  topBtn.innerHTML = "↑";
  document.body.appendChild(topBtn);

  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", y > 24);
    }
    topBtn.classList.toggle("visible", y > 420);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
    progressBar.style.width = pct.toFixed(1) + "%";
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Staggered Scroll Reveal
  const cardGroups = document.querySelectorAll(
    ".pillars-grid, .destinations-grid, .journeys-grid, .tips-list, .reviews-list, .faq-list"
  );
  cardGroups.forEach(function (group) {
    Array.from(group.children).forEach(function (child, idx) {
      child.classList.add("reveal");
      child.style.setProperty("--reveal-delay", Math.min(idx * 80, 320) + "ms");
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  // Animated count-up for numeric hero stats
  document.querySelectorAll(".stat-pill strong").forEach(function (el) {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\d+)(\+?)$/);
    if (!match) return;
    const target = parseInt(match[1], 10);
    const suffix = match[2];
    const pad = match[1].length > 1 && match[1].startsWith("0");
    let current = 0;
    const steps = 22;
    const timer = setInterval(function () {
      current++;
      const val = Math.round((target * current) / steps);
      el.textContent = (pad && val < 10 ? "0" + val : String(val)) + suffix;
      if (current >= steps) {
        el.textContent = raw;
        clearInterval(timer);
      }
    }, 28);
  });
})();
