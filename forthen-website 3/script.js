/* Forthen, front-end interactions */

document.addEventListener("DOMContentLoaded", function () {
  // Current year in footer
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Sticky nav state
  var nav = document.getElementById("nav");
  function onScroll() {
    if (window.scrollY > 24) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  var toggle = document.getElementById("navToggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Contact form: submit via fetch (AJAX) so the visitor stays on the page.
  // The hiring form is left to submit natively, because file uploads (the CV)
  // are not supported over the AJAX endpoint.
  function wireForm(formId, statusId, successMsg) {
    var form = document.getElementById(formId);
    var status = document.getElementById(statusId);
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector("button[type=submit]");
      var original = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Sending...";
      status.textContent = "";
      status.className = "form-status";

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            status.textContent = successMsg;
            status.className = "form-status ok";
          } else {
            status.textContent = "Something went wrong. Please email us directly.";
            status.className = "form-status err";
          }
        })
        .catch(function () {
          status.textContent = "Network error. Please email us directly.";
          status.className = "form-status err";
        })
        .finally(function () {
          btn.disabled = false;
          btn.textContent = original;
        });
    });
  }

  wireForm("contactForm", "contactStatus", "Thank you. Your message has been sent, we will reply shortly.");

  // Hiring form: submit with fetch so the CV file is included, then send the
  // visitor to the thank-you page via a relative path. This works on any
  // domain (localhost, the vercel.app URL, and forthen.uk) and does not depend
  // on FormSubmit's own redirect.
  (function () {
    var form = document.getElementById("hiringForm");
    var status = document.getElementById("hiringStatus");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector("button[type=submit]");
      var original = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Sending...";
      if (status) { status.textContent = ""; status.className = "form-status"; }

      fetch(form.action, { method: "POST", body: new FormData(form), mode: "no-cors" })
        .then(function () {
          window.location.href = "thankyou.html";
        })
        .catch(function () {
          btn.disabled = false;
          btn.textContent = original;
          if (status) {
            status.textContent = "Something went wrong. Please email us at ollie@forthen.uk.";
            status.className = "form-status err";
          }
        });
    });
  })();
});
