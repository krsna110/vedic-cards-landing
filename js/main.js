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
const CHECKOUT_URL = "https://rzp.io/rzp/Ghhub0q";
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

// Progressive section reveal + staggered group entrances (respects reduced motion)
const prefersNoMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const staggerSelectors = [".info-strip-grid", ".card-grid", ".learn-grid", ".audience-grid", ".cert-grid"];

staggerSelectors.forEach((sel) => {
  const group = document.querySelector(sel);
  if (!group) return;
  group.setAttribute("data-stagger-group", "");
  Array.from(group.children).forEach((child, i) => {
    child.style.setProperty("--stagger-i", String(i));
  });
});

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

  document.querySelectorAll(".reveal-block, [data-stagger-group]").forEach((el) => {
    revealObserver.observe(el);
  });
}

// Fallback scroll progress bar for browsers without CSS scroll() timeline
if (!prefersNoMotion && !(typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()"))) {
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      document.documentElement.style.setProperty("--scroll-progress", pct.toFixed(4));
      ticking = false;
    });
  }, { passive: true });
}

// Desktop-only 3D perspective card tilt (lighter on mobile phones)
const canTilt =
  !prefersNoMotion &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (canTilt) {
  document.querySelectorAll(".category-card, .cert-card, .enroll-panel, .hero-mentor-frame").forEach((card) => {
    card.classList.add("tilt-card");
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--rx", `${(-y * 5.5).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(x * 6.5).toFixed(2)}deg`);
      card.classList.add("is-tilting");
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    });
  });
}

// Duplicate gallery slides once for seamless continuous marquee & wire native <dialog> lightbox
const galleryTrack = document.querySelector(".gallery-track");
if (galleryTrack && !prefersNoMotion) {
  const originals = Array.from(galleryTrack.children);
  originals.forEach((slide) => {
    const clone = slide.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll("button").forEach((b) => b.setAttribute("tabindex", "-1"));
    galleryTrack.appendChild(clone);
  });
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
