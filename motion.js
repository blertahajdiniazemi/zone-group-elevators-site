/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP ELEVATORS — motion engine
   ---------------------------------------------------------------------
   Four jobs, all obeying the same rule: travel is UP.

     1. ARRIVAL   — content rises into place as it enters the viewport
                    and stops level. No overshoot: lifts don't bounce.
     2. TRAVEL    — scroll velocity feeds the --travel variable, so the
                    stepped seams between sections deepen as you move.
     3. INDICATOR — the shaft on the right is a working floor indicator.
                    The car tracks scroll with a little inertia, the
                    readout names the section, landings are jump links.
     4. WAKE      — a cool glow trailing the cursor on desktop.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  var started = false;

  /* ===================================================================
     1. ARRIVAL
     =================================================================== */
  var observer = null;

  function initArrival() {
    if (!("IntersectionObserver" in window)) {
      var all = document.querySelectorAll(".rise");
      for (var i = 0; i < all.length; i++) all[i].classList.add("is-arrived");
      return;
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-arrived");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }
    );

    observeAll();
  }

  function observeAll() {
    if (!observer) return;
    var items = document.querySelectorAll(".rise:not(.is-arrived)");
    for (var i = 0; i < items.length; i++) observer.observe(items[i]);
  }

  /* ===================================================================
     2 & 3. TRAVEL + INDICATOR
     Both run off one scroll loop so they can never drift apart.
     =================================================================== */
  var lastY = window.pageYOffset;
  var velocity = 0;      // smoothed scroll speed, 0..1
  var travel = 0;        // what we write to CSS
  var direction = 0;     // -1 up, 1 down
  var idleFrames = 0;

  var level = 0;         // true scroll progress, 0..1
  var carAt = 0;         // where the car actually is
  var carVel = 0;

  var carEl, floorEl, nameEl, dirEl, wellEl;
  var sections = [];     // { id, label, el, landing, links[] }
  var currentFloor = -1;

  function maxScroll() {
    return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function progress() {
    return Math.min(1, Math.max(0, window.pageYOffset / maxScroll()));
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function collectSections() {
    sections = [];
    var nav = (window.ZONE && window.ZONE.NAV) || [];
    for (var i = 0; i < nav.length; i++) {
      var node = document.getElementById(nav[i].id);
      if (!node) continue;
      sections.push({
        id: nav[i].id,
        label: nav[i].label,
        el: node,
        landing: document.querySelector('.shaft__landing[data-section="' + nav[i].id + '"]'),
        links: document.querySelectorAll('[data-section="' + nav[i].id + '"].navlink, ' +
                                         '[data-section="' + nav[i].id + '"].drawer__link')
      });
    }
  }

  /* Landings sit where their section actually sits in the document, so
     the car passing a tick means the same thing as the section starting. */
  function layoutLandings() {
    var max = maxScroll();
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      if (!s.landing) continue;
      var top = s.el.getBoundingClientRect().top + window.pageYOffset;
      var fraction = Math.min(1, Math.max(0, top / max));
      s.landing.style.top = (fraction * 100).toFixed(2) + "%";
    }
  }

  function updateFloor() {
    var mark = window.pageYOffset + 140;
    var found = 0;
    for (var i = 0; i < sections.length; i++) {
      var top = sections[i].el.getBoundingClientRect().top + window.pageYOffset;
      if (top <= mark) found = i;
    }
    if (found === currentFloor) return;
    currentFloor = found;

    for (var j = 0; j < sections.length; j++) {
      var here = j === found;
      if (sections[j].landing) sections[j].landing.classList.toggle("is-here", here);
      var links = sections[j].links;
      for (var k = 0; k < links.length; k++) links[k].classList.toggle("is-here", here);
    }

    if (floorEl) floorEl.textContent = pad(found);
    if (nameEl) nameEl.textContent = sections[found] ? sections[found].label : "";
  }

  function initIndicator() {
    carEl = document.getElementById("shaftCar");
    floorEl = document.getElementById("shaftFloor");
    nameEl = document.getElementById("shaftName");
    dirEl = document.getElementById("shaftDir");
    wellEl = document.querySelector(".shaft__well");

    collectSections();
    layoutLandings();
    updateFloor();

    var landings = document.querySelectorAll(".shaft__tick");
    for (var i = 0; i < landings.length; i++) {
      landings[i].addEventListener("click", function () {
        var target = document.getElementById(this.getAttribute("data-target"));
        if (target) target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      });
    }

    // Layout depends on final page height, which images and fonts change.
    window.addEventListener("resize", layoutLandings);
    window.addEventListener("load", function () {
      layoutLandings();
      updateFloor();
    });
  }

  function placeCar(fraction) {
    if (!carEl || !wellEl) return;
    var height = wellEl.clientHeight;
    carEl.style.transform = "translateY(" + (fraction * height).toFixed(1) + "px)";
  }

  function initScrollMotion() {
    if (reduced) {
      window.addEventListener("scroll", function () {
        placeCar(progress());
        updateFloor();
      }, { passive: true });
      placeCar(progress());
      return;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    requestAnimationFrame(tick);
  }

  function onScroll() {
    var y = window.pageYOffset;
    var delta = y - lastY;
    if (delta !== 0) direction = delta > 0 ? 1 : -1;
    lastY = y;
    // Capped so one flick of the wheel doesn't send the seams off scale.
    velocity = Math.min(1, velocity + Math.abs(delta) / 190);
    idleFrames = 0;
  }

  function tick() {
    // --- travel: rises fast while scrolling, settles slowly when you stop
    velocity *= 0.90;
    travel += (velocity - travel) * 0.16;
    root.style.setProperty("--travel", travel.toFixed(3));

    // --- the car: pulled toward the true level, damped so it eases into
    //     each stop the way a lift decelerates. Damping is high enough
    //     that it never passes the floor and comes back.
    level = progress();
    var force = (level - carAt) * 0.16;
    carVel = (carVel + force) * 0.78;
    carAt += carVel;
    placeCar(Math.max(0, Math.min(1, carAt)));

    updateFloor();

    // --- direction arrow: lit while moving, dimmed once parked
    if (dirEl) {
      idleFrames++;
      var moving = velocity > 0.012;
      dirEl.classList.toggle("is-moving", moving);
      if (moving) dirEl.classList.toggle("is-down", direction > 0);
    }

    requestAnimationFrame(tick);
  }

  /* ===================================================================
     4. Pointer wake — desktop only
     =================================================================== */
  function initWake() {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    var wakeEl = document.getElementById("wake");
    if (!wakeEl) return;

    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var cx = tx, cy = ty;

    window.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      wakeEl.classList.add("is-live");
    }, { passive: true });

    (function follow() {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      wakeEl.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      requestAnimationFrame(follow);
    })();
  }

  /* =================================================================== */
  function start() {
    if (started) return;
    started = true;
    initArrival();
    initIndicator();
    initScrollMotion();
    initWake();
  }

  // script.js calls ready() once it has built the page, so the observer
  // and the landings see the real DOM rather than an empty skeleton.
  window.ZoneMotion = { ready: start, observe: observeAll, relayout: layoutLandings };

  document.addEventListener("DOMContentLoaded", start);
})();
