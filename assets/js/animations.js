/* ==========================================================================
   Kawade Kar Solutions — Scroll Reveal, Counters, Progress bar
   ========================================================================== */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const reduced = KKS.prefersReducedMotion();

  /* --- Scroll reveal ------------------------------------------------- */
  const revealEls = KKS.qsa("[data-reveal]");
  if (revealEls.length) {
    if (reduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
    } else {
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    }
  }

  /* --- Animated counters --------------------------------------------- */
  const counters = KKS.qsa("[data-count]");
  const runCounter = (el) => {
    const target = parseFloat(el.getAttribute("data-count"));
    const decimals = (el.getAttribute("data-count").split(".")[1] || "").length;
    const duration = 1600;
    const start = performance.now();

    if (reduced) {
      el.textContent = target.toLocaleString("en-IN", { minimumFractionDigits: decimals });
      return;
    }
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      const val = target * eased;
      el.textContent = val.toLocaleString("en-IN", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString("en-IN", { minimumFractionDigits: decimals });
    };
    requestAnimationFrame(tick);
  };

  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
    } else {
      const cio = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      counters.forEach((el) => cio.observe(el));
    }
  }

  /* --- Expertise progress bars --------------------------------------- */
  const bars = KKS.qsa(".expertise-bar__fill");
  if (bars.length && "IntersectionObserver" in window) {
    const bio = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const pct = entry.target.getAttribute("data-pct") || "0";
            entry.target.style.width = pct + "%";
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach((el) => bio.observe(el));
  } else {
    bars.forEach((el) => (el.style.width = (el.getAttribute("data-pct") || "0") + "%"));
  }

  /* --- Scroll progress bar ------------------------------------------- */
  const progress = KKS.qs(".scroll-progress");
  if (progress) {
    const update = KKS.rafThrottle(() => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const height = h.scrollHeight - h.clientHeight;
      const pct = height > 0 ? (scrolled / height) * 100 : 0;
      progress.style.width = pct + "%";
    });
    window.addEventListener("scroll", update, { passive: true });
    update();
  }
});
