/* =========================================================
   Michael Folayan — Portfolio interactions
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Mobile nav toggle ---------- */
  window.navBarFunction = function () {
    var x = document.getElementById("myTopnav");
    if (!x) return;
    if (x.classList.contains("responsive")) {
      x.classList.remove("responsive");
    } else {
      x.classList.add("responsive");
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    /* ---------- Mark active nav link ---------- */
    try {
      var navLinks = document.querySelectorAll("#myTopnav a");
      var path = (window.location.pathname || "").split("/").pop() || "index.html";
      navLinks.forEach(function (a) {
        var href = (a.getAttribute("href") || "").split("/").pop();
        if (!href) return;
        if (href === path || (path === "" && href === "index.html")) {
          a.classList.add("active");
          a.setAttribute("aria-current", "page");
        }
      });
    } catch (e) { /* no-op */ }

    /* ---------- Nav scroll state ---------- */
    var nav = document.getElementById("myTopnav");
    var onScroll = function () {
      if (!nav) return;
      if (window.scrollY > 24) {
        nav.classList.add("is-scrolled");
      } else {
        nav.classList.remove("is-scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ---------- Role typewriter ---------- */
    var roleEl = document.querySelector("[data-typer]");
    if (roleEl) {
      var rolesAttr = roleEl.getAttribute("data-typer");
      var roles = [];
      try { roles = JSON.parse(rolesAttr); } catch (_) { roles = (rolesAttr || "").split("|"); }
      if (roles && roles.length) {
        var i = 0, j = 0, deleting = false;
        var typeSpeed = 70, deleteSpeed = 35, pause = 1400;
        var tick = function () {
          var current = roles[i % roles.length];
          if (!deleting) {
            roleEl.textContent = current.slice(0, ++j);
            if (j === current.length) {
              deleting = true;
              return setTimeout(tick, pause);
            }
          } else {
            roleEl.textContent = current.slice(0, --j);
            if (j === 0) {
              deleting = false;
              i++;
            }
          }
          setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
        };
        tick();
      }
    }

    /* ---------- Scroll reveal via IntersectionObserver ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    }

    /* ---------- Mouse spotlight for glass cards ---------- */
    var spotlightTargets = document.querySelectorAll(".about__wrap, .stat, .skill__item, .project");
    spotlightTargets.forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });
    });

    /* ---------- Animated counters ---------- */
    var counters = document.querySelectorAll("[data-count]");
    if ("IntersectionObserver" in window && counters.length) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseFloat(el.getAttribute("data-count")) || 0;
          var suffix = el.getAttribute("data-suffix") || "";
          var duration = 1400;
          var start = performance.now();
          var step = function (t) {
            var p = Math.min((t - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            var value = target * eased;
            el.textContent = (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + suffix;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          cio.unobserve(el);
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { cio.observe(el); });
    }

    /* ---------- Marquee duplication for seamless loop ---------- */
    var tracks = document.querySelectorAll(".marquee__track");
    tracks.forEach(function (track) {
      track.innerHTML = track.innerHTML + track.innerHTML;
    });

    /* ---------- Reviews interaction (fixed) ---------- */
    var people = document.querySelectorAll(".people img");
    var reviewText = document.querySelector(".review__text");
    var reviewerName = document.querySelector(".review__card .name");
    var reviewerWho = document.querySelector(".review__card .who");

    function handleReview(e) {
      people.forEach(function (person) { person.classList.remove("active"); });
      var t = e.currentTarget;
      t.classList.add("active");
      if (reviewText && t.dataset.review) reviewText.textContent = t.dataset.review;
      if (reviewerName && t.dataset.name) reviewerName.textContent = t.dataset.name;
      if (reviewerWho && t.dataset.who) reviewerWho.textContent = t.dataset.who;
    }
    people.forEach(function (person) { person.addEventListener("click", handleReview); });
  });
})();
