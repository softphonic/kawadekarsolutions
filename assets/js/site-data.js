/* ==========================================================================
   Kawade Kar Solutions — Centralised site links & product data
   Update demo/login/download/maps URLs here; pages bind via data attributes.
   ========================================================================== */
(function (global) {
  "use strict";

  var data = {
    maps: {
      office: "https://maps.app.goo.gl/db3iCKcsobqEinUP8"
    },

    downloads: {
      labourCessChallan: {
        name: "Labour Cess Challan",
        description: "Download the Labour Cess Challan form for works-contract compliance.",
        url: "https://www.kawadekarsolutions.in/_files/ugd/b6c801_39c9f41a0b6c4792bbfc07fec1fde98f.pdf"
      }
    },

    /* Single source for CMS Software Try Demo / Login links */
    cmsSoftware: [
      {
        id: "customer-management-software",
        name: "Customer Management Software (CMS)",
        shortName: "CMS Software",
        description:
          "Customer Management Software specially developed to help Gram Panchayats complete all required compliances. Built for Gramsaveks with clear workflow visibility and free access on web and mobile.",
        features: [
          "Stage-wise status tracking",
          "Present status of the workflow",
          "Free access to the software",
          "Mobile app for Android and iPhone",
          "Anytime, anywhere access"
        ],
        demoUrl: "https://cms.palcoa.com/public/viewdemo.php",
        loginUrl: "https://cms.palcoa.com/public/login.php"
      }
      /*
       * Add further CMS products here when available:
       * {
       *   id: "example-cms",
       *   name: "Example CMS",
       *   description: "...",
       *   features: [],
       *   demoUrl: "#",   // PLACEHOLDER — replace with real Try Demo URL
       *   loginUrl: "#"   // PLACEHOLDER — replace with real Login URL
       * }
       */
    ]
  };

  global.KKS_DATA = data;

  function applyBoundLinks() {
    document.querySelectorAll("[data-bind-href]").forEach(function (el) {
      var path = el.getAttribute("data-bind-href");
      if (!path) return;
      var value = path.split(".").reduce(function (obj, key) {
        return obj && obj[key] !== undefined ? obj[key] : null;
      }, data);
      if (typeof value === "string" && value) {
        el.setAttribute("href", value);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyBoundLinks);
  } else {
    applyBoundLinks();
  }
})(window);
