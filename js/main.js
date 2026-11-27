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
