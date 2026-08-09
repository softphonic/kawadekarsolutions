/* ==========================================================================
   Kawade Kar Solutions — Shared Footer, Floating Actions & Quick Popup
   Injected at end of <body>. Runs at top-level (defer) BEFORE DOMContentLoaded
   so main.js handlers can bind to the generated elements.
   ========================================================================== */
(function injectSharedChrome() {
  "use strict";

  var wa = "https://wa.me/919921403224";
  var waMsg = wa + "?text=Hello%20Kawade%20Kar%20Solutions%2C%20I%27d%20like%20to%20enquire%20about%20your%20tax%20compliance%20services.";

  var footerHTML = '' +
  '<footer class="site-footer">' +
    '<div class="container">' +
      '<div class="footer-top">' +
        '<div class="footer-brand">' +
          '<a class="brand" href="index.html" aria-label="Kawade Kar Solutions — Home">' +
            '<img class="brand__logo" src="assets/images/logo.avif" alt="Kawade Kar Solutions Pvt Ltd logo" width="69" height="46" />' +
            '<span class="brand__text"><span class="brand__name">Kawade Kar Solutions</span><span class="brand__tag">Tax &amp; Compliance</span></span>' +
          '</a>' +
          '<p class="footer-about">Specialist government tax and compliance consultants — helping departments, Gram Panchayats and contractors stay fully compliant across GST, TDS, Income Tax, Professional Tax, Labour Cess and Royalty.</p>' +
          '<div class="footer-social">' +
            '<a href="' + wa + '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2a.4.4 0 0 0 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3A2.8 2.8 0 0 0 6 8.9a4.9 4.9 0 0 0 1 2.6 11 11 0 0 0 4.3 3.8c1.6.6 1.9.5 2.3.5a2.4 2.4 0 0 0 1.6-1.1 1.9 1.9 0 0 0 .2-1.1c-.1-.1-.3-.2-.5-.3z"/></svg></a>' +
            '<a href="tel:+919921403224" aria-label="Call us"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></a>' +
            '<a href="mailto:kawadekarsolutions@gmail.com" aria-label="Email us"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg></a>' +
          '</div>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Company</h4>' +
          '<nav class="footer-links" aria-label="Company links">' +
            '<a href="about.html">About Us</a><a href="services.html">Our Services</a><a href="industries.html">Industries</a><a href="resources.html">Resources</a><a href="contact.html">Contact</a>' +
          '</nav>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Explore</h4>' +
          '<nav class="footer-links" aria-label="Explore links">' +
            '<a href="services.html">GST Compliance</a><a href="services.html">Income Tax &amp; TDS</a><a href="index.html#cms-software">CMS Software</a><a href="resources.html">Download Resources</a><a href="privacy-policy.html">Privacy Policy</a>' +
          '</nav>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>Get in touch</h4>' +
          '<ul class="footer-contact">' +
            '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> Tinhewadi Road, Bazarpeth, Rajgurunagar, Khed, Pune, Maharashtra – 410505</li>' +
            '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg> <a href="tel:+919921403224">+91 99214 03224</a></li>' +
            '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg> <a href="mailto:kawadekarsolutions@gmail.com">kawadekarsolutions@gmail.com</a></li>' +
          '</ul>' +
          '<form class="newsletter" data-newsletter novalidate>' +
            '<label for="nl-email-f">Subscribe for tax updates</label>' +
            '<div class="newsletter__field">' +
              '<input type="email" id="nl-email-f" name="email" placeholder="Your email" aria-label="Your email address" required />' +
              '<button class="btn btn--gold btn--sm" type="submit">Join</button>' +
            '</div>' +
            '<p class="newsletter-note" style="font-size:.78rem;margin-top:.5rem" aria-live="polite"></p>' +
          '</form>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<p>&copy; <span data-year>2026</span> Kawade Kar Solutions Pvt Ltd. All rights reserved.</p>' +
        '<nav aria-label="Legal"><a href="privacy-policy.html">Privacy Policy</a><a href="sitemap.xml">Sitemap</a><a href="contact.html">Contact</a></nav>' +
      '</div>' +
    '</div>' +
  '</footer>';

  var floatiesHTML = '' +
  '<div class="floaties">' +
    '<button class="float-btn float-btn--call" type="button" data-open-popup aria-label="Open quick enquiry form" style="background:var(--grad-gold);color:var(--navy-800)">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' +
    '</button>' +
    '<a class="float-btn float-btn--wa" href="' + waMsg + '" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">' +
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2a.4.4 0 0 0 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3A2.8 2.8 0 0 0 6 8.9a4.9 4.9 0 0 0 1 2.6 11 11 0 0 0 4.3 3.8c1.6.6 1.9.5 2.3.5a2.4 2.4 0 0 0 1.6-1.1 1.9 1.9 0 0 0 .2-1.1c-.1-.1-.3-.2-.5-.3z"/></svg>' +
    '</a>' +
    '<a class="float-btn float-btn--call" href="tel:+919921403224" aria-label="Call Kawade Kar Solutions">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>' +
    '</a>' +
  '</div>' +
  '<button class="back-to-top" type="button" aria-label="Back to top">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>' +
  '</button>';

  var popupHTML = '' +
  '<div class="quick-popup" role="dialog" aria-modal="true" aria-labelledby="qp-title" aria-hidden="true">' +
    '<div class="quick-popup__card">' +
      '<button class="quick-popup__close" type="button" data-close-popup aria-label="Close">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
      '</button>' +
      '<h3 id="qp-title">Quick Enquiry</h3>' +
      '<p>Share your details and our team will call you back within one business day.</p>' +
      '<form data-ajax-form action="https://formsubmit.co/ajax/kawadekarsolutions@gmail.com" method="POST" novalidate>' +
        '<input type="hidden" name="_subject" value="Quick enquiry from website" />' +
        '<input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off" aria-hidden="true" />' +
        '<div class="field" style="margin-bottom:1rem"><label for="qp-name">Name <span class="req">*</span></label><input id="qp-name" name="name" type="text" required placeholder="Your name" /><span class="error-text">Please enter your name.</span></div>' +
        '<div class="field" style="margin-bottom:1rem"><label for="qp-phone">Phone <span class="req">*</span></label><input id="qp-phone" name="phone" type="tel" required placeholder="Mobile number" /><span class="error-text">Please enter a valid phone number.</span></div>' +
        '<div class="field" style="margin-bottom:1.25rem"><label for="qp-msg">Message</label><textarea id="qp-msg" name="message" placeholder="How can we help?" style="min-height:90px"></textarea></div>' +
        '<button class="btn btn--primary btn--block" type="submit">Request a Call Back</button>' +
        '<div class="form-status" role="status" aria-live="polite"></div>' +
      '</form>' +
    '</div>' +
  '</div>';

  var target = document.querySelector("[data-footer-placeholder]");
  var markup = footerHTML + floatiesHTML + popupHTML;
  if (target) {
    target.outerHTML = markup;
  } else {
    document.body.insertAdjacentHTML("beforeend", markup);
  }
})();
