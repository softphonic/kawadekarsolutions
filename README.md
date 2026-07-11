# Kawade Kar Solutions Pvt Ltd — Website

A premium, enterprise-grade **static website** for Kawade Kar Solutions Pvt Ltd, a government tax and compliance consultancy based in Rajgurunagar, Pune.

Built with **HTML5, CSS3 and vanilla JavaScript (ES6)** only — no frameworks, no build tools, no package manager, no backend. Everything runs by opening `index.html` and deploys directly to GitHub Pages.

---

## ✨ Highlights

- Modern, luxurious "consulting firm" aesthetic (navy + professional blue + gold accents)
- Fully responsive from **320px to 1920px** (portrait, landscape, tablet, desktop)
- **Dark mode** toggle with system preference detection and `localStorage` persistence
- Sticky glass header, mega footer, floating WhatsApp/Call/Quick-Enquiry buttons, back-to-top
- Scroll progress bar, preloader, animated counters, scroll-reveal animations, animated skill bars
- Accessible: semantic HTML, ARIA, keyboard navigation, visible focus states, skip link, reduced-motion support
- SEO ready: meta tags, Open Graph, Twitter cards, canonical URLs, `robots.txt`, `sitemap.xml`, JSON-LD (LocalBusiness, WebSite, Breadcrumb, FAQPage)
- Print-friendly pages and downloadable, print-ready checklist documents
- Service search, quick-contact popup, static newsletter UI

## 📁 Structure

```
/
├─ index.html            Home
├─ about.html            About Us
├─ services.html         Services + compliance calendar + search
├─ industries.html       Industries We Serve
├─ resources.html        Download Resources
├─ tax-updates.html      Latest Tax Updates
├─ faq.html              FAQ (with FAQPage schema)
├─ contact.html          Contact + form + Google Maps
├─ privacy-policy.html   Privacy Policy
├─ 404.html              Custom 404 page
├─ robots.txt
├─ sitemap.xml
├─ manifest.json
├─ CNAME                 Custom domain for GitHub Pages
├─ .nojekyll             Serve files as-is on GitHub Pages
└─ assets/
   ├─ css/  (variables, style, components, animations, responsive)
   ├─ js/   (utils, main, animations, footer)
   ├─ images/  (og-image.svg)
   ├─ icons/   (reserved)
   ├─ fonts/   (reserved — fonts loaded via Google Fonts)
   ├─ favicon/ (favicon.svg)
   └─ resources/ (checklists.html — printable/downloadable)
```

The shared footer, floating action buttons and quick-contact popup are injected by
`assets/js/footer.js` into the `<div data-footer-placeholder></div>` on each page,
keeping markup DRY and consistent.

## 🚀 Deploy to GitHub Pages

1. Create a repository and push all files to the default branch (e.g. `main`).
2. In **Settings → Pages**, set the source to the branch root (`/`).
3. (Custom domain) The included `CNAME` points to `www.kawadekarsolutions.in`.
   Configure the domain's DNS to point to GitHub Pages, then enable **Enforce HTTPS**.
4. If deploying under a project subpath instead of a custom domain, remove `CNAME`
   and note that `404.html` uses root-absolute paths (`/...`) intended for a root domain.

To preview locally, simply open `index.html` in a browser, or run any static server
(e.g. `python -m http.server`) from the project root.

## 📬 Contact form setup (no backend required)

Forms post to **FormSubmit** via AJAX:
`https://formsubmit.co/ajax/kawadekarsolutions@gmail.com`

**First-time activation:** submit the form once (or trigger a submission) so FormSubmit
sends a confirmation email to `kawadekarsolutions@gmail.com`. Click the activation link
once; after that, all submissions are delivered automatically. No API keys are stored
in the code. To use EmailJS instead, replace the `action`/submit logic in
`assets/js/main.js` (the `data-ajax-form` handler).

Until an endpoint is activated, the form still validates and shows a friendly success
message so the UX is never broken.

## 🖼️ Logo

The header, footer, preloader and 404 page use the company's **registered logo**,
self-hosted at `assets/images/logo.avif`. The `.brand__logo` styling in
`assets/css/style.css` renders it cleanly on both light and dark backgrounds
(a white rounded tile is applied automatically on dark surfaces).

If the logo already includes the company name, you may remove the
`<span class="brand__text">…</span>` next to it for a cleaner logo-only lockup.
To change the logo, simply replace `assets/images/logo.avif` (keep the filename)
or find-and-replace the path across the project.

The `favicon.svg` and social share image (`og-image.svg`) use a matching monogram; swap
these for logo-based versions if preferred.

## 🎨 Customisation

- **Colours / spacing / radii / shadows:** `assets/css/variables.css`
- **Business details** (phone, email, address) appear in each page and in `footer.js`
- **Tax updates & resources** are plain static HTML — edit directly, no build step

## 📝 Business information (source of truth)

- **Company:** Kawade Kar Solutions Pvt Ltd
- **Address:** Tinhewadi Road, Bazarpeth, Rajgurunagar, Khed, Pune, Maharashtra – 410505
- **Phone / WhatsApp:** +91 99214 03224
- **Email:** kawadekarsolutions@gmail.com

---

© Kawade Kar Solutions Pvt Ltd. All rights reserved.
