(function () {
  "use strict";

  function initStars() {
    var container = document.querySelector(".stars");
    if (!container) return;
    var count = window.innerWidth < 640 ? 40 : 80;
    for (var i = 0; i < count; i++) {
      var star = document.createElement("span");
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";
      star.style.animationDelay = (Math.random() * 4.5).toFixed(2) + "s";
      container.appendChild(star);
    }
  }

  function initMovies() {
    var list = document.getElementById("moviesList");
    if (!list || typeof MOVIES === "undefined") return;

    MOVIES.forEach(function (movie, index) {
      var section = document.createElement("section");
      var align = index % 2 === 0 ? "align-right" : "align-left";
      section.className = "movie-section reveal " + align;
      if (movie.background) {
        section.style.backgroundImage =
          "url('assets/images/movies/" + movie.background + "')";
      } else {
        section.classList.add("no-bg");
      }

      var logo = document.createElement("img");
      logo.className = "logo";
      logo.loading = "lazy";
      logo.src = "assets/images/movies/" + movie.logo;
      logo.alt = movie.title;

      var fanart = document.createElement("img");
      fanart.className = "fanart";
      fanart.loading = "lazy";
      fanart.src = "assets/images/movies/" + movie.fanart;
      fanart.alt = "Fan art still from " + movie.title;

      section.appendChild(logo);
      section.appendChild(fanart);
      list.appendChild(section);
    });
  }

  function initReveal() {
    var targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("in-view");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initLightbox() {
    var lightbox = document.getElementById("lightbox");
    var lightboxImg = document.getElementById("lightboxImg");
    var closeBtn = document.getElementById("lightboxClose");
    if (!lightbox || !lightboxImg) return;

    var zoomables = document.querySelectorAll(
      ".frame img, .movie-section .fanart"
    );

    function open(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || "";
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function close() {
      lightbox.classList.remove("is-open");
      lightboxImg.src = "";
      document.body.style.overflow = "";
    }

    zoomables.forEach(function (img) {
      img.addEventListener("click", function (event) {
        event.stopPropagation();
        open(img.getAttribute("src"), img.getAttribute("alt"));
      });
    });

    closeBtn.addEventListener("click", close);
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) close();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
  }

  function initTilt() {
    var cards = document.querySelectorAll(".tilt-card");
    if (!cards.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    var maxRotate = 9; // degrees
    var maxSkew = 3; // degrees

    cards.forEach(function (card) {
      card.addEventListener("mouseenter", function () {
        card.classList.add("tilting");
      });

      card.addEventListener("mousemove", function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width;
        var y = (event.clientY - rect.top) / rect.height;
        var rotateY = (x - 0.5) * maxRotate * 2;
        var rotateX = (0.5 - y) * maxRotate * 2;
        var skewX = (x - 0.5) * maxSkew;
        card.style.transform =
          "perspective(1000px) rotateX(" +
          rotateX.toFixed(2) +
          "deg) rotateY(" +
          rotateY.toFixed(2) +
          "deg) skewX(" +
          skewX.toFixed(2) +
          "deg) scale(1.025)";
      });

      card.addEventListener("mouseleave", function () {
        card.classList.remove("tilting");
        card.style.transform = "";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initStars();
    initMovies();
    initReveal();
    initLightbox();
    initTilt();
  });
})();
