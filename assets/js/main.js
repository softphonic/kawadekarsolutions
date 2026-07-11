/* ==========================================================================
   Kawade Kar Solutions — Core interactions
   ========================================================================== */
"use strict";

/* --- Preloader (hide as early as possible) ---------------------------- */
window.addEventListener("load", () => {
  const pre = document.querySelector(".preloader");
  if (pre) {
    pre.classList.add("is-done");
    setTimeout(() => pre.remove(), 600);
  }
});
// Safety: never let the preloader trap the page
setTimeout(() => {
  const pre = document.querySelector(".preloader");
  if (pre && !pre.classList.contains("is-done")) {
    pre.classList.add("is-done");
    setTimeout(() => pre.remove(), 600);
  }
}, 3500);

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  /* --- Sticky header shadow ------------------------------------------ */
  const header = KKS.qs(".site-header");
  if (header) {
    const onScroll = KKS.rafThrottle(() => {
      header.classList.toggle("is-scrolled", window.scrollY > 20);
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* --- Mobile navigation drawer -------------------------------------- */
  const navToggle = KKS.qs(".nav-toggle");
  const nav = KKS.qs(".primary-nav");
  const backdrop = KKS.qs(".nav-backdrop");

  const closeNav = () => {
    if (!nav) return;
    nav.classList.remove("is-open");
    if (backdrop) backdrop.classList.remove("is-open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
    body.style.removeProperty("overflow");
  };
  const openNav = () => {
    if (!nav) return;
    nav.classList.add("is-open");
    if (backdrop) backdrop.classList.add("is-open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "true");
    body.style.overflow = "hidden";
  };

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      open ? closeNav() : openNav();
    });
    if (backdrop) backdrop.addEventListener("click", closeNav);
    KKS.qsa(".primary-nav a").forEach((a) => a.addEventListener("click", closeNav));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
    window.addEventListener("resize", KKS.debounce(() => {
      if (window.innerWidth > 900) closeNav();
    }, 150));
  }

  /* --- Back to top ---------------------------------------------------- */
  const toTop = KKS.qs(".back-to-top");
  if (toTop) {
    const onScroll = KKS.rafThrottle(() => {
      toTop.classList.toggle("is-visible", window.scrollY > 600);
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: KKS.prefersReducedMotion() ? "auto" : "smooth" });
    });
  }

  /* --- FAQ accordion -------------------------------------------------- */
  KKS.qsa(".faq-item").forEach((item) => {
    const btn = KKS.qs(".faq-q", item);
    const ans = KKS.qs(".faq-a", item);
    if (!btn || !ans) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      // close siblings within the same list
      const list = item.closest(".faq-list");
      if (list) {
        KKS.qsa(".faq-item.is-open", list).forEach((other) => {
          if (other !== item) {
            other.classList.remove("is-open");
            const oBtn = KKS.qs(".faq-q", other);
            const oAns = KKS.qs(".faq-a", other);
            if (oBtn) oBtn.setAttribute("aria-expanded", "false");
            if (oAns) oAns.style.maxHeight = null;
          }
        });
      }
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      ans.style.maxHeight = !isOpen ? ans.scrollHeight + "px" : null;
    });
  });

  /* --- Quick contact popup ------------------------------------------- */
  const popup = KKS.qs(".quick-popup");
  const openers = KKS.qsa("[data-open-popup]");
  const closers = KKS.qsa("[data-close-popup]");
  let lastFocused = null;
  const openPopup = () => {
    if (!popup) return;
    lastFocused = document.activeElement;
    popup.classList.add("is-open");
    popup.setAttribute("aria-hidden", "false");
    body.style.overflow = "hidden";
    const focusable = popup.querySelector("input, button, a");
    if (focusable) setTimeout(() => focusable.focus(), 60);
  };
  const closePopup = () => {
    if (!popup) return;
    popup.classList.remove("is-open");
    popup.setAttribute("aria-hidden", "true");
    body.style.removeProperty("overflow");
    if (lastFocused) lastFocused.focus();
  };
  openers.forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openPopup(); }));
  closers.forEach((b) => b.addEventListener("click", closePopup));
  if (popup) {
    popup.addEventListener("click", (e) => { if (e.target === popup) closePopup(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && popup.classList.contains("is-open")) closePopup();
    });
  }

  /* --- Service search ------------------------------------------------- */
  const search = KKS.qs("[data-search]");
  if (search) {
    const cards = KKS.qsa("[data-search-item]");
    const empty = KKS.qs(".search-empty");
    search.addEventListener("input", KKS.debounce(() => {
      const term = search.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const hay = (card.getAttribute("data-search-item") || card.textContent).toLowerCase();
        const match = hay.includes(term);
        card.style.display = match ? "" : "none";
        if (match) visible++;
      });
      if (empty) empty.classList.toggle("is-visible", visible === 0);
    }, 120));
  }

  /* --- Forms (client validation + FormSubmit AJAX) ------------------- */
  KKS.qsa("form[data-ajax-form]").forEach((form) => {
    const status = KKS.qs(".form-status", form) || form.parentElement.querySelector(".form-status");
    const submitBtn = form.querySelector('[type="submit"]');

    const showStatus = (type, msg) => {
      if (!status) return;
      status.className = "form-status is-visible is-" + type;
      status.innerHTML =
        (type === "success"
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>') +
        "<span>" + msg + "</span>";
    };

    const validateField = (field) => {
      const wrap = field.closest(".field");
      let ok = true;
      if (field.hasAttribute("required") && !field.value.trim()) ok = false;
      if (ok && field.type === "email" && field.value) {
        ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
      }
      if (ok && field.type === "tel" && field.value) {
        ok = /^[0-9+\-\s()]{7,15}$/.test(field.value.trim());
      }
      if (wrap) wrap.classList.toggle("has-error", !ok);
      return ok;
    };

    form.querySelectorAll("input, textarea, select").forEach((f) => {
      f.addEventListener("blur", () => validateField(f));
      f.addEventListener("input", () => {
        const wrap = f.closest(".field");
        if (wrap && wrap.classList.contains("has-error")) validateField(f);
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fields = Array.from(form.querySelectorAll("input[required], textarea[required], select[required]"));
      const allValid = fields.map(validateField).every(Boolean);
      // consent check
      const consent = form.querySelector('input[type="checkbox"][required]');
      if (consent && !consent.checked) {
        showStatus("error", "Please accept the privacy policy to continue.");
        return;
      }
      if (!allValid) {
        showStatus("error", "Please complete the highlighted fields correctly.");
        const firstErr = form.querySelector(".field.has-error input, .field.has-error textarea");
        if (firstErr) firstErr.focus();
        return;
      }

      const endpoint = form.getAttribute("action");
      const usesFormSubmit = endpoint && endpoint.includes("formsubmit.co");

      if (submitBtn) { submitBtn.disabled = true; submitBtn.dataset.label = submitBtn.textContent; submitBtn.textContent = "Sending…"; }

      try {
        if (usesFormSubmit) {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: new FormData(form),
          });
          if (!res.ok) throw new Error("Network error");
          showStatus("success", "Thank you! Your enquiry has been received. Our team will respond within one business day.");
          form.reset();
        } else {
          // No live endpoint configured yet — demonstrate success UX gracefully
          await new Promise((r) => setTimeout(r, 700));
          showStatus("success", "Thank you! Your enquiry has been recorded. Connect the form endpoint to receive emails (see README).");
          form.reset();
        }
      } catch (err) {
        showStatus("error", "Something went wrong. Please call us on 9921403224 or email kawadekarsolutions@gmail.com.");
      } finally {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitBtn.dataset.label || "Submit"; }
      }
    });
  });

  /* --- Newsletter (static UI) ---------------------------------------- */
  KKS.qsa("form[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const note = form.parentElement.querySelector(".newsletter-note");
      if (input && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
        if (note) { note.textContent = "You're subscribed. Thank you!"; note.style.color = "var(--gold-400)"; }
        form.reset();
      } else if (note) {
        note.textContent = "Please enter a valid email address.";
        note.style.color = "#ffb4b4";
      }
    });
  });

  /* --- Active nav link based on current page ------------------------- */
  const path = location.pathname.split("/").pop() || "index.html";
  KKS.qsa(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === path || (path === "index.html" && (href === "index.html" || href === "./" || href === "/"))) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
});
