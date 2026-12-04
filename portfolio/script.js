// Portfolio JavaScript — Innovative Interactions
document.addEventListener("DOMContentLoaded", function () {
  // ---- Mobile menu toggle ----
  const burger = document.getElementById("burger");
  const coverNavigation = document.getElementById("coverNavigation");
  const navFixed = document.getElementById("navFixed");
  const navFixedClose = document.getElementById("navFixedClose");
  const navLinks = document.querySelectorAll(".navFixed__link, .navDesktop__link");

  function openMobileNav() {
    if (navFixed) navFixed.classList.add("navFixed--show");
    if (burger) burger.style.display = "none";
    if (coverNavigation) coverNavigation.style.display = "none";
  }
  function closeMobileNav() {
    if (navFixed) navFixed.classList.remove("navFixed--show");
    if (burger) burger.style.display = "flex";
    if (coverNavigation) coverNavigation.style.display = "block";
  }

  if (burger) burger.addEventListener("click", openMobileNav);
  if (navFixedClose) navFixedClose.addEventListener("click", closeMobileNav);
  navLinks.forEach(link => link.addEventListener("click", closeMobileNav));

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // ---- Scroll reveal animation (Intersection Observer) ----
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

  document.querySelectorAll(".reveal, .skill__text, .project__card, .aboutMe__introduction, .contact__form").forEach(el => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });

  // ---- Parallax on cover ----
  const cover = document.querySelector(".cover");
  if (cover) {
    window.addEventListener("scroll", () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.35;
      if (scrolled < window.innerHeight) {
        cover.style.backgroundPosition = center px;
      }
    });
  }

  // ---- Contact form ----
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (form) {
    function success() {
      form.reset();
      if (status) {
        status.classList.remove("error");
        status.classList.add("success");
        status.textContent = "Thanks! Your message has been sent.";
        setTimeout(() => { status.textContent = ""; status.classList.remove("success"); }, 5000);
      }
    }
    function error() {
      if (status) {
        status.classList.remove("success");
        status.classList.add("error");
        status.textContent = "Oops! There was a problem sending your message.";
        setTimeout(() => { status.textContent = ""; status.classList.remove("error"); }, 5000);
      }
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const btn = form.querySelector(".contact__btn");
      const originalText = btn.textContent;
      btn.textContent = "Sending...";
      btn.style.opacity = "0.8";

      const data = new FormData(form);
      ajax(form.method, form.action, data, success, error);

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.opacity = "1";
      }, 1500);
    });
  }

  // ---- AJAX helper ----
  function ajax(method, url, data, success, error) {
    const xhr = new XMLHttpRequest();
    xhr.open(method, url);
    xhr.setRequestHeader("Accept", "application/json");
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== XMLHttpRequest.DONE) return;
      if (xhr.status === 200 || xhr.status === 201) {
        success(xhr.response, xhr.responseType);
      } else {
        error(xhr.status, xhr.response, xhr.responseType);
      }
    };
    xhr.send(data);
  }
});