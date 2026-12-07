/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP ELEVATORS — page builder
   ---------------------------------------------------------------------
   Renders every section from content.js. index.html holds the skeleton;
   this file fills it. To change wording, phone numbers or services,
   edit content.js — you should not need to touch this file.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var Z = window.ZONE || {};
  var T = Z.TEXT || {};
  var DISPLAY_PHONE = Z.DISPLAY_PHONE || "";
  var CALL_PHONE = Z.CALL_PHONE || "";
  var services = Z.SERVICES || [];

  var activeFilter = "all";
  var lastFocused = null;

  /* ---------------------------------------------------------------
     Helpers
     --------------------------------------------------------------- */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function el(id) { return document.getElementById(id); }

  function setText(id, value) {
    var node = el(id);
    if (node) node.textContent = value == null ? "" : value;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  var PLACEHOLDER =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
        '<defs><linearGradient id="p" x1="0" y1="0" x2="0.6" y2="1">' +
          '<stop offset="0%" stop-color="#1E2833"/>' +
          '<stop offset="100%" stop-color="#0C1117"/>' +
        '</linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#p)"/>' +
        '<rect x="150" y="88" width="100" height="150" fill="none" ' +
          'stroke="#4A7591" stroke-width="2"/>' +
        '<line x1="200" y1="88" x2="200" y2="238" stroke="#6F9FBC" ' +
          'stroke-width="2" opacity="0.8"/>' +
      '</svg>'
    );

  function attachImage(img, src, alt) {
    if (!img) return;
    if (alt != null) img.alt = alt;
    img.src = src || PLACEHOLDER;
    img.onerror = function () { this.onerror = null; this.src = PLACEHOLDER; };
  }

  /* Service icons. Stroked line art, same drawing language as the
     illustrations in /images. viewBox is 24x24 throughout. */
  var ICONS = {
    install:     '<path d="M4 21V6l8-3 8 3v15"/><path d="M12 3v18"/><path d="M8 9h8"/><path d="M8 14h8"/>',
    maintain:    '<rect x="4.5" y="3.5" width="15" height="17" rx="2"/><path d="M9 3.5V6h6V3.5"/><path d="M8 11.5l2.4 2.4L16 8.3"/><path d="M8 17.5h8"/>',
    modernize:   '<path d="M12 20V4"/><path d="M7 9l5-5 5 5"/><path d="M4 20h16"/><path d="M6 15h4M14 15h4"/>',
    repair:      '<path d="M14.5 4.5a4 4 0 0 0 5 5L21 8v3.5L12.5 20a2.5 2.5 0 0 1-3.5-3.5L17.5 8H14z"/><path d="M6.5 6.5 3 3"/>',
    residential: '<path d="M4 21V8l8-5 8 5v13"/><rect x="9" y="12" width="6" height="9"/><path d="M12 12v9"/><path d="M9 16.5h6"/>',
    commercial:  '<rect x="3" y="4" width="8" height="17"/><rect x="13" y="9" width="8" height="12"/><path d="M6 8h2M6 12h2M6 16h2M16 13h2M16 17h2"/>',
    custom:      '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6"/><circle cx="10" cy="12" r="1.1"/><circle cx="14" cy="12" r="1.1"/><circle cx="10" cy="16" r="1.1"/><circle cx="14" cy="16" r="1.1"/>'
  };

  function icon(key) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' +
      (ICONS[key] || ICONS.custom) + "</svg>";
  }

  /* ---------------------------------------------------------------
     Site-wide details
     --------------------------------------------------------------- */
  function fillSiteDetails() {
    var telLinks = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < telLinks.length; i++) {
      telLinks[i].setAttribute("href", "tel:" + CALL_PHONE);
    }
    setText("topbarPhone", DISPLAY_PHONE);
    // On narrow phones the number is hidden and the pill becomes an icon,
    // so the accessible name has to carry it instead.
    var callBtn = document.querySelector(".callbtn");
    if (callBtn) {
      callBtn.setAttribute("aria-label", (T.callLabel || "Telefono") + " " + DISPLAY_PHONE);
    }
    setText("footerPhone", DISPLAY_PHONE);
    setText("footerNote", (Z.CONTACT || {}).footerNote);
  }

  /* ---------------------------------------------------------------
     Navigation and the shaft indicator's landings
     --------------------------------------------------------------- */
  function buildNav() {
    var nav = Z.NAV || [];
    var main = el("mainnav");
    var drawer = el("drawerNav");
    var landings = el("shaftLandings");

    var mainHTML = "", drawerHTML = "", landingHTML = "";

    for (var i = 0; i < nav.length; i++) {
      var item = nav[i];
      if (item.nav && main) {
        mainHTML += '<a class="navlink" href="#' + esc(item.id) + '" ' +
          'data-section="' + esc(item.id) + '">' + esc(item.label) + "</a>";
      }
      drawerHTML += '<a class="drawer__link" href="#' + esc(item.id) + '" ' +
        'data-section="' + esc(item.id) + '">' +
        '<span class="drawer__num">' + pad(i) + "</span>" +
        "<span>" + esc(item.label) + "</span></a>";

      landingHTML += '<li class="shaft__landing" data-section="' + esc(item.id) + '">' +
        '<button class="shaft__tick" type="button" data-target="' + esc(item.id) + '" ' +
        'aria-label="' + esc(zgT("Kalo te ") + item.label) + '"></button></li>';
    }

    if (main) main.innerHTML = mainHTML;
    if (drawer) drawer.innerHTML = drawerHTML;
    if (landings) landings.innerHTML = landingHTML;
  }

  function initMenu() {
    var btn = el("menubtn");
    var drawer = el("drawer");
    if (!btn || !drawer) return;

    function close() {
      drawer.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", T.menuOpen || "Menyja");
    }

    btn.setAttribute("aria-label", T.menuOpen || "Menyja");

    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      if (open) { close(); return; }
      drawer.hidden = false;
      btn.setAttribute("aria-expanded", "true");
      btn.setAttribute("aria-label", T.menuClose || "Mbyll menynë");
    });

    drawer.addEventListener("click", function (event) {
      if (event.target.closest(".drawer__link")) close();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
  }

  /* ---------------------------------------------------------------
     Hero
     --------------------------------------------------------------- */
  function buildHero() {
    var h = Z.HERO || {};
    setText("heroEyebrow", h.eyebrow);
    setText("heroLineOne", h.lineOne);
    setText("heroLineTwo", h.lineTwo);
    setText("heroTagline", h.tagline);
    setText("heroCtaPrimary", h.ctaPrimary);

    var secondary = el("heroCtaSecondary");
    if (secondary) {
      var label = secondary.querySelector(".btn__label");
      if (label) label.textContent = h.ctaSecondary || "";
    }

    var facts = el("heroFacts");
    if (facts && h.facts) {
      var out = "";
      for (var i = 0; i < h.facts.length; i++) {
        out += '<div class="fact"><dt>' + esc(h.facts[i].label) + "</dt>" +
               "<dd>" + esc(h.facts[i].value) + "</dd></div>";
      }
      facts.innerHTML = out;
    }

    attachImage(el("carPanelPhoto"), h.panelImage, h.panelAlt || "");
    setText("carPanelLabel", h.panelLabel);
    setText("carPanelTitle", h.panelTitle);
    setText("carPanelNote", h.panelNote);
  }

  /* ---------------------------------------------------------------
     Section seams — a stepped profile of floor levels. The level list
     is emitted twice so translateX(-50%) loops seamlessly.
     --------------------------------------------------------------- */
  function stepPath(levels) {
    var seq = levels.concat(levels);
    var seg = 2880 / seq.length;
    var d = "M0," + seq[0];
    for (var i = 0; i < seq.length; i++) {
      d += " H" + ((i + 1) * seg).toFixed(1);
      d += " V" + seq[(i + 1) % seq.length];
    }
    // Left open and stroked, not filled: a filled step profile reads as
    // a bar chart, a drawn one reads as floor levels going past.
    return d;
  }

  function buildSeams() {
    var back = stepPath([86, 72, 96, 80, 66, 90, 76, 100, 70, 88, 78, 94]);
    var front = stepPath([78, 94, 68, 88, 100, 74, 92, 66, 84, 98, 72, 90]);
    var backs = document.querySelectorAll(".seam__back");
    var fronts = document.querySelectorAll(".seam__front");
    for (var i = 0; i < backs.length; i++) backs[i].setAttribute("d", back);
    for (var j = 0; j < fronts.length; j++) fronts[j].setAttribute("d", front);
  }

  /* ---------------------------------------------------------------
     Service cards
     --------------------------------------------------------------- */
  function categories() {
    var seen = [], out = ["all"];
    for (var i = 0; i < services.length; i++) {
      var c = services[i].category;
      if (c && seen.indexOf(c) === -1) { seen.push(c); out.push(c); }
    }
    return out;
  }

  function buildFilters() {
    var wrap = el("filterButtons");
    if (!wrap) return;
    var cats = categories(), out = "";
    for (var i = 0; i < cats.length; i++) {
      var label = cats[i] === "all" ? (T.filterAll || "Të gjitha") : cats[i];
      out += '<button class="filter' + (i === 0 ? " is-active" : "") + '" ' +
        'type="button" data-filter="' + esc(cats[i]) + '">' +
        "<span>" + esc(label) + "</span></button>";
    }
    wrap.innerHTML = out;

    var buttons = wrap.querySelectorAll(".filter");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].addEventListener("click", function () {
        if (this.classList.contains("is-active")) return;
        for (var k = 0; k < buttons.length; k++) buttons[k].classList.remove("is-active");
        this.classList.add("is-active");
        activeFilter = this.getAttribute("data-filter");

        var grid = el("servicesGrid");
        var cards = grid.querySelectorAll(".card");
        for (var c = 0; c < cards.length; c++) cards[c].classList.remove("is-arrived");
        setTimeout(function () { renderGrid(true); }, cards.length ? 220 : 0);
      });
    }
  }

  function buildCard(item, index, position) {
    var card = document.createElement("article");
    card.className = "card rise";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", (T.detailOpen || "Shiko detajet për") + " " + item.title);
    card.setAttribute("data-delay", String(position % 3));

    card.innerHTML =
      '<div class="card__head">' +
        '<span class="card__icon" aria-hidden="true">' + icon(item.icon) + "</span>" +
        '<span class="card__tag">' + esc(item.category || "") + "</span>" +
      "</div>" +
      '<div class="card__body">' +
        '<h3 class="card__title">' + esc(item.title) + "</h3>" +
        '<p class="card__lead">' + esc(item.lead || "") + "</p>" +
        '<div class="card__actions">' +
          '<button class="card__more" type="button">' + esc(T.cardMore || "Detajet") + "</button>" +
          '<a class="card__offer" href="#oferta">' + esc(T.cardOffer || "Kërko ofertë") + "</a>" +
        "</div>" +
      "</div>";

    card.addEventListener("click", function (event) {
      if (event.target.closest(".card__offer")) return;
      lastFocused = card;
      openDetail(index);
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        lastFocused = card;
        openDetail(index);
      }
    });

    return card;
  }

  function renderGrid(animate) {
    var grid = el("servicesGrid");
    var count = el("filterCount");
    if (!grid) return;
    grid.innerHTML = "";

    var visible = [];
    for (var i = 0; i < services.length; i++) {
      if (activeFilter === "all" || services[i].category === activeFilter) visible.push(i);
    }

    if (count) {
      count.textContent = visible.length + " " +
        (visible.length === 1 ? (T.countOne || "shërbim") : (T.countMany || "shërbime"));
    }

    if (!visible.length) {
      grid.innerHTML = '<p class="services__empty">' + esc(T.empty || "") + " " +
        esc(DISPLAY_PHONE) + " " + esc(T.emptyEnd || "") + "</p>";
      return;
    }

    for (var j = 0; j < visible.length; j++) {
      var card = buildCard(services[visible[j]], visible[j], j);
      grid.appendChild(card);
      if (animate) {
        (function (node, delay) {
          setTimeout(function () { node.classList.add("is-arrived"); }, 40 + delay * 65);
        })(card, j);
      }
    }

    if (!animate && window.ZoneMotion && window.ZoneMotion.observe) {
      window.ZoneMotion.observe();
    }
  }

  /* ---------------------------------------------------------------
     Detail panel
     --------------------------------------------------------------- */
  function openDetail(index) {
    var item = services[index];
    if (!item) return;

    var panel = el("detail");
    var body = el("detailBody");
    if (!panel || !body) return;

    var points = "";
    if (item.points && item.points.length) {
      points = '<p class="detail__subhead">' + esc(T.detailPoints || "Çfarë përfshihet") +
        '</p><ul class="detail__points">';
      for (var i = 0; i < item.points.length; i++) {
        points += "<li>" + esc(item.points[i]) + "</li>";
      }
      points += "</ul>";
    }

    body.innerHTML =
      '<img class="detail__photo" alt="">' +
      '<div class="detail__body">' +
        '<span class="detail__tag">' + esc(item.category || "") + "</span>" +
        '<h2 class="detail__title" id="detailTitle">' + esc(item.title) + "</h2>" +
        '<p class="detail__lead">' + esc(item.lead || "") + "</p>" +
        '<p class="detail__text">' + esc(item.body || "") + "</p>" +
        points +
        '<div class="detail__actions">' +
          '<a class="btn btn--solid" href="tel:' + esc(CALL_PHONE) + '">' +
            '<span aria-hidden="true">&#9742;</span> ' +
            esc(T.detailCall || "Telefono") + " " + esc(DISPLAY_PHONE) +
          "</a>" +
          '<a class="btn btn--ghost" href="#oferta" data-close>' +
            '<span class="btn__sweep" aria-hidden="true"></span>' +
            '<span class="btn__label">' + esc(T.cardOffer || "Kërko ofertë") + "</span>" +
          "</a>" +
        "</div>" +
        '<p class="detail__note">' + esc(T.detailNote || "") + " " + esc(item.title) + "</p>" +
      "</div>";

    attachImage(body.querySelector(".detail__photo"), item.image, item.title);

    panel.hidden = false;
    document.body.classList.add("is-locked");
    var scroll = el("detailBody");
    if (scroll) scroll.scrollTop = 0;

    var closeBtn = panel.querySelector(".detail__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    var panel = el("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused) { lastFocused.focus(); lastFocused = null; }
  }

  function initDetail() {
    var panel = el("detail");
    if (!panel) return;
    panel.addEventListener("click", function (event) {
      if (event.target.closest("[data-close]")) closeDetail();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDetail();
    });
  }

  /* ---------------------------------------------------------------
     Zgjidhje për çdo objekt
     --------------------------------------------------------------- */
  function buildSolutions() {
    var s = Z.SOLUTIONS || {};
    setText("solEyebrow", s.eyebrow);
    setText("solTitle", s.title);
    setText("solBody", s.body);
    attachImage(el("solImage"), s.image, s.imageAlt || "");
    setText("solBuildingsLabel", s.buildingsLabel);

    var factors = el("solFactors");
    if (factors && s.factors) {
      var out = "";
      for (var i = 0; i < s.factors.length; i++) {
        out += '<div class="spectable__cell"><dt>' + esc(s.factors[i].label) + "</dt>" +
               "<dd>" + esc(s.factors[i].value) + "</dd></div>";
      }
      factors.innerHTML = out;
    }

    var chips = el("solBuildings");
    if (chips && s.buildings) {
      var list = "";
      for (var j = 0; j < s.buildings.length; j++) {
        list += "<li>" + esc(s.buildings[j]) + "</li>";
      }
      chips.innerHTML = list;
    }
  }

  /* ---------------------------------------------------------------
     Instalime të reja
     --------------------------------------------------------------- */
  function buildInstall() {
    var s = Z.INSTALL || {};
    setText("insEyebrow", s.eyebrow);
    setText("insTitle", s.title);
    setText("insBody", s.body);
    setText("insNote", s.note);
    attachImage(el("insImage"), s.image, s.imageAlt || "");

    var phases = el("insPhases");
    if (phases && s.phases) {
      var out = "";
      for (var i = 0; i < s.phases.length; i++) {
        out += '<li class="phase">' +
          '<span class="phase__num">' + pad(i + 1) + "</span>" +
          '<div><p class="phase__title">' + esc(s.phases[i].title) + "</p>" +
          '<p class="phase__text">' + esc(s.phases[i].text) + "</p></div></li>";
      }
      phases.innerHTML = out;
    }
  }

  /* ---------------------------------------------------------------
     Modernizimi
     --------------------------------------------------------------- */
  function buildModernize() {
    var s = Z.MODERNIZE || {};
    setText("modEyebrow", s.eyebrow);
    setText("modTitle", s.title);
    setText("modBody", s.body);
    attachImage(el("modImage"), s.image, s.imageAlt || "");

    var list = el("modItems");
    if (list && s.items) {
      var out = "";
      for (var i = 0; i < s.items.length; i++) {
        out += '<li class="upgrade rise" data-delay="' + (i % 3) + '">' +
          '<p class="upgrade__title">' + esc(s.items[i].title) + "</p>" +
          '<p class="upgrade__text">' + esc(s.items[i].text) + "</p></li>";
      }
      list.innerHTML = out;
    }
  }

  /* ---------------------------------------------------------------
     Mirëmbajtje dhe servis
     --------------------------------------------------------------- */
  function buildMaintenance() {
    var s = Z.MAINTENANCE || {};
    setText("mntEyebrow", s.eyebrow);
    setText("mntTitle", s.title);
    setText("mntBody", s.body);
    attachImage(el("mntImage"), s.image, s.imageAlt || "");

    var wrap = el("mntPlans");
    if (wrap && s.plans) {
      var out = "";
      for (var i = 0; i < s.plans.length; i++) {
        var plan = s.plans[i], points = "";
        for (var p = 0; p < plan.points.length; p++) {
          points += "<li>" + esc(plan.points[p]) + "</li>";
        }
        out += '<div class="plan rise" data-delay="' + (i + 1) + '">' +
          '<h3 class="plan__title">' + esc(plan.title) + "</h3>" +
          '<p class="plan__lead">' + esc(plan.lead) + "</p>" +
          '<ul class="plan__points">' + points + "</ul></div>";
      }
      wrap.innerHTML = out;
    }
  }

  /* ---------------------------------------------------------------
     Pse Zone Elevators
     --------------------------------------------------------------- */
  function buildReasons() {
    var s = Z.REASONS || {};
    setText("whyEyebrow", s.eyebrow);
    setText("whyTitle", s.title);

    var list = el("whyItems");
    if (list && s.items) {
      var out = "";
      for (var i = 0; i < s.items.length; i++) {
        out += '<li class="reason rise" data-delay="' + (i % 4) + '">' +
          '<p class="reason__title">' + esc(s.items[i].title) + "</p>" +
          '<p class="reason__text">' + esc(s.items[i].text) + "</p></li>";
      }
      list.innerHTML = out;
    }
  }

  /* ---------------------------------------------------------------
     Si funksionon
     --------------------------------------------------------------- */
  function buildProcess() {
    var s = Z.PROCESS || {};
    setText("procEyebrow", s.eyebrow);
    setText("procTitle", s.title);

    var list = el("procSteps");
    if (list && s.steps) {
      var out = "";
      for (var i = 0; i < s.steps.length; i++) {
        out += '<li class="step rise" data-delay="' + (i % 3) + '">' +
          '<span class="step__num">' + pad(i + 1) + "</span>" +
          '<div><h3 class="step__title">' + esc(s.steps[i].title) + "</h3>" +
          '<p class="step__text">' + esc(s.steps[i].text) + "</p></div></li>";
      }
      list.innerHTML = out;
    }
  }

  /* ---------------------------------------------------------------
     Kontakti
     --------------------------------------------------------------- */
  function buildContact() {
    var s = Z.CONTACT || {};
    setText("conEyebrow", s.eyebrow);
    setText("conTitle", s.title);
    setText("conBody", s.body);

    var list = el("contactItems");
    if (!list) return;

    var items = [
      { label: zgT("Telefoni"), value: DISPLAY_PHONE, href: "tel:" + CALL_PHONE,
        note: zgT("Përgjigjemi gjatë orarit të punës") },
      { label: zgT("Email"), value: Z.EMAIL, href: "mailto:" + Z.EMAIL,
        note: zgT("Për oferta dhe dokumentacion teknik") },
      { label: zgT("Mbulimi"), value: Z.COVERAGE, note: zgT("Bazuar në ") + (Z.BASE_CITY || "") },
      { label: zgT("Orari"), value: Z.HOURS, note: zgT("Ndërhyrjet planifikohen paraprakisht") }
    ];

    var out = "";
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var cls = "contact__value" +
        (String(it.value || "").length > 22 ? " contact__value--long" : "");
      var value = it.href
        ? '<a class="' + cls + '" href="' + esc(it.href) + '">' + esc(it.value) + "</a>"
        : '<span class="' + cls + '">' + esc(it.value) + "</span>";
      out += '<li class="contact rise" data-delay="' + (i % 4) + '">' +
        '<span class="contact__label">' + esc(it.label) + "</span>" +
        value +
        '<span class="contact__note">' + esc(it.note || "") + "</span></li>";
    }
    list.innerHTML = out;
  }

  /* ---------------------------------------------------------------
     Kërko ofertë — form
     There is no server behind this page, so the form does the honest
     thing: it validates, assembles the request, and hands it to the
     visitor's own mail app or WhatsApp with everything filled in.
     --------------------------------------------------------------- */
  function optionList(values, placeholder) {
    var out = '<option value="" disabled selected>' + esc(placeholder) + "</option>";
    for (var i = 0; i < values.length; i++) {
      out += '<option value="' + esc(values[i]) + '">' + esc(values[i]) + "</option>";
    }
    return out;
  }

  function buildForm() {
    var o = Z.OFFER || {};
    var f = o.fields || {};
    setText("offEyebrow", o.eyebrow);
    setText("offTitle", o.title);
    setText("offBody", o.body);
    setText("formSubmit", o.submit);
    setText("formRequiredNote", o.requiredNote);
    setText("sentTitle", T.formReadyHead);
    setText("sentNote", T.formReadyNote);
    setText("sentEmail", T.formEmailBtn);
    setText("sentBack", T.formEditBtn);

    var whats = el("sentWhats"), call = el("sentCall");
    if (whats) whats.querySelector(".btn__label").textContent = T.formWhatsBtn || "";
    if (call) {
      call.querySelector(".btn__label").textContent = T.formCallBtn || "";
      call.setAttribute("href", "tel:" + CALL_PHONE);
    }

    var grid = el("formGrid");
    if (!grid) return;

    function wrap(name, label, control, full) {
      return '<div class="field-wrap' + (full ? " field-wrap--full" : "") +
        '" data-field="' + name + '">' +
        '<label for="f-' + name + '">' + esc(label) + "</label>" + control +
        '<span class="field-msg" id="msg-' + name + '"></span></div>';
    }

    grid.innerHTML =
      wrap("name", f.name.label,
        '<input id="f-name" name="name" type="text" autocomplete="name" placeholder="' +
        esc(f.name.placeholder) + '">') +
      wrap("phone", f.phone.label,
        '<input id="f-phone" name="phone" type="tel" autocomplete="tel" placeholder="' +
        esc(f.phone.placeholder) + '">') +
      wrap("email", f.email.label,
        '<input id="f-email" name="email" type="email" autocomplete="email" placeholder="' +
        esc(f.email.placeholder) + '">') +
      wrap("floors", f.floors.label,
        '<input id="f-floors" name="floors" type="number" min="1" max="120" placeholder="' +
        esc(f.floors.placeholder) + '">') +
      wrap("object", f.object.label,
        '<select id="f-object" name="object">' +
        optionList(o.objectTypes || [], f.object.placeholder) + "</select>") +
      wrap("service", f.service.label,
        '<select id="f-service" name="service">' +
        optionList(o.serviceTypes || [], f.service.placeholder) + "</select>") +
      wrap("message", f.message.label,
        '<textarea id="f-message" name="message" rows="4" placeholder="' +
        esc(f.message.placeholder) + '"></textarea>', true);
  }

  function fieldError(name, message) {
    var wrapEl = document.querySelector('[data-field="' + name + '"]');
    var msg = el("msg-" + name);
    if (wrapEl) wrapEl.classList.toggle("is-invalid", !!message);
    if (msg) msg.textContent = message || "";
  }

  function clearErrors() {
    var names = ["name", "phone", "email", "object", "service", "message"];
    for (var i = 0; i < names.length; i++) fieldError(names[i], "");
    var summary = el("formError");
    if (summary) { summary.hidden = true; summary.textContent = ""; }
  }

  function validate(values) {
    var errors = [];

    if (!values.name || values.name.length < 2) {
      errors.push(["name", T.errName]);
    }
    if (!values.phone) {
      errors.push(["phone", T.errPhone]);
    } else if (values.phone.replace(/\D/g, "").length < 8) {
      errors.push(["phone", T.errPhoneShort]);
    }
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
      errors.push(["email", T.errEmail]);
    }
    if (!values.object) errors.push(["object", T.errObject]);
    if (!values.service) errors.push(["service", T.errService]);
    if (!values.message || values.message.length < 10) {
      errors.push(["message", T.errMessage]);
    }
    return errors;
  }

  function composeRequest(v) {
    var lines = [
      zgT("Emri dhe mbiemri: ") + v.name,
      zgT("Telefoni: ") + v.phone
    ];
    if (v.email) lines.push(zgT("Email: ") + v.email);
    lines.push(zgT("Lloji i objektit: ") + v.object);
    lines.push(zgT("Shërbimi: ") + v.service);
    if (v.floors) lines.push(zgT("Numri i kateve: ") + v.floors);
    lines.push("", zgT("Kërkesa:"), v.message);
    return lines.join("\n");
  }

  function initForm() {
    var form = el("offerForm");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearErrors();

      var values = {
        name:    (form.name.value || "").trim(),
        phone:   (form.phone.value || "").trim(),
        email:   (form.email.value || "").trim(),
        object:  form.object.value || "",
        service: form.service.value || "",
        floors:  (form.floors.value || "").trim(),
        message: (form.message.value || "").trim()
      };

      var errors = validate(values);
      if (errors.length) {
        for (var i = 0; i < errors.length; i++) fieldError(errors[i][0], errors[i][1]);
        var summary = el("formError");
        if (summary) { summary.textContent = T.errSummary || ""; summary.hidden = false; }
        var firstField = document.querySelector(".field-wrap.is-invalid");
        var input = firstField && firstField.querySelector("input, select, textarea");
        if (input) input.focus();
        return;
      }

      var body = composeRequest(values);
      var subject = (Z.OFFER || {}).mailSubject || zgT("Kërkesë për ofertë");

      var mail = el("sentEmail");
      if (mail) {
        mail.setAttribute("href", "mailto:" + Z.EMAIL +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body));
      }

      var whats = el("sentWhats");
      if (whats) {
        whats.setAttribute("href", "https://wa.me/" + CALL_PHONE.replace(/\D/g, "") +
          "?text=" + encodeURIComponent(subject + "\n\n" + body));
      }

      form.hidden = true;
      var sent = el("formSent");
      if (sent) {
        sent.hidden = false;
        sent.classList.add("is-arrived");
        sent.setAttribute("tabindex", "-1");
        sent.focus();
      }
    });

    var back = el("sentBack");
    if (back) {
      back.addEventListener("click", function () {
        var sent = el("formSent");
        if (sent) sent.hidden = true;
        form.hidden = false;
        var first = form.querySelector("input");
        if (first) first.focus();
      });
    }
  }

  /* --------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    fillSiteDetails();
    buildNav();
    initMenu();
    buildHero();
    buildSeams();
    buildFilters();
    renderGrid(false);
    initDetail();
    buildSolutions();
    buildInstall();
    buildModernize();
    buildMaintenance();
    buildReasons();
    buildProcess();
    buildContact();
    buildForm();
    initForm();

    if (window.ZoneMotion && window.ZoneMotion.ready) window.ZoneMotion.ready();
  });
})();
