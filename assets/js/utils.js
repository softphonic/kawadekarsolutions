/* ==========================================================================
   Kawade Kar Solutions — Utilities (theme, helpers)
   Vanilla ES6. No dependencies.
   ========================================================================== */
"use strict";

const KKS = (() => {
  /** Query helpers */
  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /** Debounce */
  const debounce = (fn, wait = 120) => {
    let t;
    return function (...args) {
      clearTimeout(t);
      t = setTimeout(() => fn.apply(this, args), wait);
    };
  };

  /** Throttle via rAF */
  const rafThrottle = (fn) => {
    let ticking = false;
    return function (...args) {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          fn.apply(this, args);
          ticking = false;
        });
      }
    };
  };

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return { qs, qsa, debounce, rafThrottle, prefersReducedMotion };
})();

/* --- Theme management ------------------------------------------------- */
(function themeManager() {
  const STORAGE_KEY = "kks-theme";
  const root = document.documentElement;

  const getStored = () => {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  };
  const setStored = (val) => {
    try { localStorage.setItem(STORAGE_KEY, val); } catch (e) { /* ignore */ }
  };

  const systemPrefersDark = () =>
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#060d1f" : "#0a1f44");
    const toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  };

  // Initial theme (stored > system)
  const initial = getStored() || (systemPrefersDark() ? "dark" : "light");
  applyTheme(initial);

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      setStored(next);
    });
  });

  // Respond to system changes only if user hasn't chosen
  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      if (!getStored()) applyTheme(e.matches ? "dark" : "light");
    });
  }
})();

/* --- Current year in footers ----------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  KKS.qsa("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
