"use strict";

(function () {
  // Interactive Hero Mini-Cards
  const miniCards = document.querySelectorAll(".hero-mini-card");
  const heroBg = document.getElementById("heroBgLayer");
  const spotlightNote = document.getElementById("heroSpotlightNote");

  miniCards.forEach(function (card) {
    card.addEventListener("click", function () {
      miniCards.forEach(function (c) { c.classList.remove("active"); });
      card.classList.add("active");

      const bg = card.dataset.bg;
      const note = card.dataset.note;

      if (heroBg && bg) {
        heroBg.style.backgroundImage =
          "linear-gradient(115deg, rgba(8, 23, 16, 0.92) 0%, rgba(14, 38, 27, 0.72) 55%, rgba(8, 23, 16, 0.88) 100%), url('" + bg + "')";
      }
      if (spotlightNote && note) {
        spotlightNote.innerHTML = "<strong>Now Highlighting:</strong> " + note;
      }
    });
  });

  // District Spotlight Tabs
  const districtTabs = document.querySelectorAll(".district-tab");
  const mainImg = document.getElementById("spotlightMainImg");
  const subImg = document.getElementById("spotlightSubImg");
  const caption = document.getElementById("spotlightCaption");
  const subCaption = document.getElementById("spotlightSubCaption");

  const districtMedia = {
    ratnapura: {
      main: "images/sinharaja.jpg",
      sub: "images/ratnapura-gems.jpg",
      caption: "Sinharaja Rainforest · Ratnapura"
    },
    kegalle: {
      main: "images/kitulgala.jpg",
      sub: "images/pinnawala.jpg",
      caption: "Kitulgala & Kelani River · Kegalle"
    }
  };

  districtTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      const target = tab.dataset.district;

      districtTabs.forEach(function (t) {
        const isCurrent = t === tab;
        t.classList.toggle("active", isCurrent);
        t.setAttribute("aria-selected", String(isCurrent));
      });

      document.querySelectorAll(".district-panel").forEach(function (panel) {
        const show = panel.id === "panel-" + target;
        panel.hidden = !show;
        panel.classList.toggle("active", show);
      });

      const media = districtMedia[target];
      if (media && mainImg && subImg && caption) {
        mainImg.src = media.main;
        subImg.src = media.sub;
        caption.textContent = media.caption;
        if (subCaption) {
          subCaption.textContent = target === "ratnapura"
            ? "Ratnapura Gem Heritage · Ratnapura"
            : "Pinnawala Elephant Sanctuary · Kegalle";
        }
      }
    });
  });

  // Quick View Modal on Home Page
  const quickModal = document.getElementById("quickModal");
  const qmClose = document.getElementById("qmClose");
  const qmImg = document.getElementById("qmImg");
  const qmLoc = document.getElementById("qmLoc");
  const qmTitle = document.getElementById("qmTitle");
  const qmDesc = document.getElementById("qmDesc");
  const qmLink = document.getElementById("qmLink");

  function closeQuickModal() {
    if (!quickModal) return;
    quickModal.classList.remove("show");
    quickModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".link-quick-view").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!quickModal) return;
      qmImg.src = btn.dataset.image;
      qmImg.alt = btn.dataset.title;
      qmLoc.textContent = btn.dataset.location;
      qmTitle.textContent = btn.dataset.title;
      qmDesc.textContent = btn.dataset.desc;
      qmLink.href = btn.dataset.link;

      quickModal.classList.add("show");
      quickModal.setAttribute("aria-hidden", "false");
      qmClose.focus();
    });
  });

  if (qmClose) qmClose.addEventListener("click", closeQuickModal);
  if (quickModal) {
    quickModal.addEventListener("click", function (e) {
      if (e.target === quickModal) closeQuickModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && quickModal && quickModal.classList.contains("show")) {
      closeQuickModal();
    }
  });

  // Expanding Photo Showcase hover/focus state
  const slices = document.querySelectorAll(".gallery-slice");
  slices.forEach(function (slice) {
    slice.addEventListener("mouseenter", function () {
      slices.forEach(function (s) { s.classList.remove("active"); });
      slice.classList.add("active");
    });
  });

  // Interactive Vibe Finder
  const vibeData = {
    thrill: {
      img: "images/kitulgala.jpg",
      badge: "Kegalle · 1–2 Days",
      title: "Kitulgala & Kelani River",
      desc: "Dive into white-water rafting, canyoning, and emerald rainforest trails along the iconic Kelani River.",
      link: "destination/destination.html#kitulgala"
    },
    mist: {
      img: "images/sri-padaya.jpg",
      badge: "Ratnapura · 1–2 Days",
      title: "Sri Pada (Adam's Peak)",
      desc: "Ascend Sri Lanka's sacred cloud-kissed summit for a breathtaking dawn panorama above the mist.",
      link: "destination/destination.html#sri-pada"
    },
    wildlife: {
      img: "images/sinharaja.jpg",
      badge: "Ratnapura · 2–3 Days",
      title: "Sinharaja Forest Reserve",
      desc: "Walk with a licensed naturalist beneath ancient rainforest canopies alive with endemic birds.",
      link: "destination/destination.html#sinharaja"
    },
    heritage: {
      img: "images/ratnapura-gems.jpg",
      badge: "Ratnapura · 1–2 Days",
      title: "Ratnapura Gem Heritage & Saman Devalaya",
      desc: "Explore South Asia's legendary sapphire capital and the centuries-old Maha Saman Devalaya shrine.",
      link: "destination/destination.html#ratnapura"
    },
    chill: {
      img: "images/bopath-hq.jpg",
      badge: "Kuruwita · 1–2 Days",
      title: "Bopath Ella & Belihuloya",
      desc: "Unwind beside the iconic Bo-leaf waterfall and cool mountain streams in peaceful hillside villages.",
      link: "destination/destination.html#bopath"
    }
  };

  const vibeBtns = document.querySelectorAll(".vibe-btn");
  const vibeImg = document.getElementById("vibeImg");
  const vibeBadge = document.getElementById("vibeBadge");
  const vibeTitle = document.getElementById("vibeTitle");
  const vibeDesc = document.getElementById("vibeDesc");
  const vibeLink = document.getElementById("vibeLink");

  vibeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const info = vibeData[btn.dataset.vibe];
      if (!info) return;
      vibeBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");

      vibeImg.src = info.img;
      vibeImg.alt = info.title;
      vibeBadge.textContent = info.badge;
      vibeTitle.textContent = info.title;
      vibeDesc.textContent = info.desc;
      vibeLink.href = info.link;
    });
  });

  // Cinematic hero depth
  const hero = document.getElementById("heroSection");
  if (hero && heroBg && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("mousemove", function (event) {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroBg.style.transform =
        "scale(1.035) translate(" + (-x * 10).toFixed(1) + "px," + (-y * 8).toFixed(1) + "px)";
    });
    hero.addEventListener("mouseleave", function () {
      heroBg.style.transform = "scale(1.035)";
    });
  }
})();
