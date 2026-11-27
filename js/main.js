const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function closeMenu() {
  if (!nav || !menuButton) return;
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}

menuButton?.addEventListener("click", () => {
  if (!nav) return;
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav?.classList.contains("open")) {
    closeMenu();
    menuButton?.focus();
  }
});

const yearEl = document.querySelector("#year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Replace this with the verified checkout/payment URL before launch.
const CHECKOUT_URL = "";
const enrollButton = document.querySelector("#enroll-button");
const hasVerifiedCheckout = /^https?:\/\/\S+/i.test(CHECKOUT_URL.trim());

if (enrollButton) {
  if (hasVerifiedCheckout) {
    enrollButton.href = CHECKOUT_URL.trim();
  }
  enrollButton.addEventListener("click", (event) => {
    if (!hasVerifiedCheckout) {
      event.preventDefault();
      alert("Checkout link abhi connect nahi hua hai. Launch se pehle verified payment URL add karein.");
    }
  });
}

document.querySelectorAll("[data-pending-policy]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const label = link.getAttribute("data-pending-policy") || "Policy";
    alert(`${label} link abhi connect nahi hua hai. Launch se pehle confirmed URL add karein.`);
  });
});

// Progressive section reveal (respects reduced motion, never hides content permanently)
const prefersNoMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersNoMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-reveal-ready");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
  );

  document.querySelectorAll(".reveal-block").forEach((el) => {
    revealObserver.observe(el);
  });
}

// Classroom snap-carousel controls, markers & native <dialog> lightbox
const gallery = document.querySelector(".classroom-gallery");
const track = gallery?.querySelector(".gallery-track");
const slides = track ? Array.from(track.querySelectorAll(".gallery-slide")) : [];
const markersNav = gallery?.querySelector(".gallery-markers");
const statusEl = gallery?.querySelector('[role="status"]');

if (gallery && track && slides.length && markersNav) {
  let activeIndex = 0;
  let settleTimer;

  const markers = slides.map((slide, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("aria-label", slide.dataset.markerName || `Photo ${index + 1}`);
    if (index === 0) btn.setAttribute("aria-current", "true");
    btn.addEventListener("click", () => scrollToSlide(index));
    markersNav.appendChild(btn);
    return btn;
  });

  function nearestIndex() {
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((slide, idx) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(center - slideCenter);
      if (dist < bestDist) {
        bestDist = dist;
        best = idx;
      }
    });
    return best;
  }

  function updateMarkers(idx) {
    if (idx === activeIndex) return;
    activeIndex = idx;
    markers.forEach((m, i) => {
      if (i === idx) m.setAttribute("aria-current", "true");
      else m.removeAttribute("aria-current");
    });
  }

  function scrollToSlide(idx) {
    const target = slides[(idx + slides.length) % slides.length];
    const left = target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2;
    track.scrollTo({
      left,
      behavior: prefersNoMotion ? "auto" : "smooth",
    });
    updateMarkers((idx + slides.length) % slides.length);
  }

  gallery.querySelectorAll(".gallery-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dir = btn.dataset.direction === "next" ? 1 : -1;
      scrollToSlide(nearestIndex() + dir);
    });
  });

  const onSettle = () => {
    const idx = nearestIndex();
    updateMarkers(idx);
    if (statusEl) statusEl.textContent = `Classroom photo ${idx + 1} of ${slides.length}`;
  };

  track.addEventListener("scroll", () => {
    requestAnimationFrame(() => updateMarkers(nearestIndex()));
    if (!("onscrollend" in window)) {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(onSettle, 140);
    }
  }, { passive: true });

  if ("onscrollend" in window) {
    track.addEventListener("scrollend", onSettle);
  }

  // Accessible auto-scroll (respects reduced motion, hover/focus, and Pause/Play button)
  const autoplayToggle = gallery.querySelector("[data-autoplay-toggle]");
  let userPaused = prefersNoMotion;
  let pointerOrFocusPaused = false;
  let galleryInView = true;
  let autoplayTimer = null;

  function syncToggleUI() {
    if (!autoplayToggle) return;
    autoplayToggle.textContent = userPaused ? "Play" : "Pause";
    autoplayToggle.setAttribute("aria-label", userPaused ? "Play auto-scroll" : "Pause auto-scroll");
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    const lightboxOpen = document.querySelector("#classroom-lightbox")?.open;
    if (userPaused || pointerOrFocusPaused || !galleryInView || lightboxOpen || document.hidden) return;
    autoplayTimer = setInterval(() => {
      scrollToSlide(nearestIndex() + 1);
    }, 3500);
  }

  syncToggleUI();
  autoplayToggle?.addEventListener("click", () => {
    userPaused = !userPaused;
    syncToggleUI();
    if (userPaused) stopAutoplay();
    else startAutoplay();
  });

  gallery.addEventListener("pointerenter", () => { pointerOrFocusPaused = true; stopAutoplay(); });
  gallery.addEventListener("pointerleave", () => { pointerOrFocusPaused = false; startAutoplay(); });
  gallery.addEventListener("focusin", () => { pointerOrFocusPaused = true; stopAutoplay(); });
  gallery.addEventListener("focusout", (e) => {
    if (!gallery.contains(e.relatedTarget)) {
      pointerOrFocusPaused = false;
      startAutoplay();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      galleryInView = entries[0]?.isIntersecting ?? true;
      if (galleryInView) startAutoplay();
      else stopAutoplay();
    }, { threshold: 0.25 }).observe(gallery);
  } else {
    startAutoplay();
  }
}

const lightbox = document.querySelector("#classroom-lightbox");
const lightboxImg = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");

if (lightbox && lightboxImg && lightboxCaption) {
  document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lightboxImg.src = btn.dataset.lightboxSrc || "";
      lightboxImg.alt = btn.dataset.lightboxAlt || "";
      lightboxCaption.textContent = btn.dataset.lightboxAlt || "";
      lightbox.showModal();
    });
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e) => {
      const r = lightbox.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    lightbox.addEventListener("pointerdown", (e) => { pressedOutside = outside(e); });
    lightbox.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e)) lightbox.close();
    });
  }
}
