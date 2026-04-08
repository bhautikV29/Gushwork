(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    .matches;

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");

  function setNavOpen(open) {
    document.body.classList.toggle("nav-open", open);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      setNavOpen(!document.body.classList.contains("nav-open"));
    });
    navMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setNavOpen(false);
      });
    });
    var navCta = document.querySelector(".site-nav__cta");
    if (navCta) {
      navCta.addEventListener("click", function () {
        setNavOpen(false);
      });
    }
  }

  var scrollTick = false;

  function onScrollHeader() {
    document.body.classList.toggle("is-scrolled", window.scrollY > 6);
    scrollTick = false;
  }

  function onScroll() {
    if (!scrollTick) {
      window.requestAnimationFrame(onScrollHeader);
      scrollTick = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScrollHeader();

  var HERO_IMAGES = [
    {
      src: "assets/hero-slider.jpg",
      alt: "Crew handling orange netting and equipment on deck",
    },
    {
      src:"https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=900&q=80",
      alt: "Orange commercial fishing nets and buoys",
    },
    {
      src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=80",
      alt: "Orange industrial HDPE pipe coils",
    },
    {
      src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80",
      alt: "Industrial piping installation",
    },
    {
      src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80",
      alt: "Manufacturing facility floor",
    },
    {
      src: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=900&q=80",
      alt: "Water infrastructure construction",
    },
  ];

  var heroMainImg = document.getElementById("heroMainImg");
  var heroThumbs = document.getElementById("heroThumbs");
  var heroPrev = document.getElementById("heroPrev");
  var heroNext = document.getElementById("heroNext");
  var heroMainWrap = document.getElementById("heroMainWrap");
  var heroIdx = 0;

  function setHeroIndex(i) {
    heroIdx = (i + HERO_IMAGES.length) % HERO_IMAGES.length;
    if (heroMainImg) {
      heroMainImg.src = HERO_IMAGES[heroIdx].src;
      heroMainImg.alt = HERO_IMAGES[heroIdx].alt;
    }
    if (heroThumbs) {
      var buttons = heroThumbs.querySelectorAll("button");
      buttons.forEach(function (btn, j) {
        btn.classList.toggle("is-active", j === heroIdx);
        btn.setAttribute("aria-current", j === heroIdx ? "true" : "false");
      });
    }
  }

  if (heroThumbs && heroMainImg) {
    HERO_IMAGES.forEach(function (item, i) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", "Show image " + (i + 1));
      var thumb = document.createElement("img");
      thumb.src = item.src;
      thumb.alt = "";
      thumb.width = 144;
      thumb.height = 144;
      btn.appendChild(thumb);
      btn.addEventListener("click", function () {
        setHeroIndex(i);
      });
      li.appendChild(btn);
      heroThumbs.appendChild(li);
    });
    setHeroIndex(0);
  }

  if (heroPrev) {
    heroPrev.addEventListener("click", function () {
      setHeroIndex(heroIdx - 1);
    });
  }
  if (heroNext) {
    heroNext.addEventListener("click", function () {
      setHeroIndex(heroIdx + 1);
    });
  }

  var zoomEl = document.getElementById("heroZoom");
  var zoomInner = document.getElementById("heroZoomInner");
  var heroLens = document.getElementById("heroLens");
  var ZOOM = 2.45;
  var LENS_SIZE = 112;

  function heroZoomDisabled() {
    return (
      reducedMotion ||
      window.matchMedia("(max-width: 1024px)").matches
    );
  }

  function hideHeroZoom() {
    if (zoomEl) {
      zoomEl.classList.remove("is-active");
      zoomEl.setAttribute("hidden", "");
      zoomEl.setAttribute("aria-hidden", "true");
    }
    if (heroLens) {
      heroLens.classList.remove("is-active");
      heroLens.setAttribute("hidden", "");
      heroLens.setAttribute("aria-hidden", "true");
    }
  }

  function showHeroZoom() {
    if (!zoomEl) return;
    zoomEl.removeAttribute("hidden");
    zoomEl.setAttribute("aria-hidden", "false");
    zoomEl.classList.add("is-active");
    if (heroLens) {
      heroLens.removeAttribute("hidden");
      heroLens.setAttribute("aria-hidden", "false");
      heroLens.classList.add("is-active");
    }
  }

  function onHeroZoomMove(e) {
    if (!heroMainImg || !zoomInner) return;
    if (heroZoomDisabled()) return;
    var rect = heroMainImg.getBoundingClientRect();
    var lx = e.clientX - rect.left - LENS_SIZE / 2;
    var ly = e.clientY - rect.top - LENS_SIZE / 2;
    lx = Math.max(0, Math.min(lx, rect.width - LENS_SIZE));
    ly = Math.max(0, Math.min(ly, rect.height - LENS_SIZE));

    if (heroLens) {
      heroLens.style.left = lx + "px";
      heroLens.style.top = ly + "px";
      heroLens.style.width = LENS_SIZE + "px";
      heroLens.style.height = LENS_SIZE + "px";
    }

    var cx = lx + LENS_SIZE / 2;
    var cy = ly + LENS_SIZE / 2;
    var bx = cx / rect.width;
    var by = cy / rect.height;

    var src = heroMainImg.currentSrc || heroMainImg.src;
    zoomInner.style.backgroundImage = 'url("' + src + '")';
    var bgW = rect.width * ZOOM;
    var bgH = rect.height * ZOOM;
    zoomInner.style.backgroundSize = bgW + "px " + bgH + "px";
    var panelW = zoomEl.offsetWidth || 280;
    var panelH = zoomEl.offsetHeight || 280;
    zoomInner.style.backgroundPosition =
      -(bx * bgW - panelW / 2) + "px " + -(by * bgH - panelH / 2) + "px";
  }

  if (heroMainWrap && heroMainImg && zoomEl && zoomInner) {
    heroMainWrap.addEventListener(
      "mousemove",
      function (e) {
        if (e.target !== heroMainImg) return;
        if (heroZoomDisabled()) return;
        if (!heroMainImg.complete || heroMainImg.naturalWidth === 0) return;
        showHeroZoom();
        onHeroZoomMove(e);
      },
      true
    );
    heroMainWrap.addEventListener("mouseleave", function () {
      hideHeroZoom();
    });
    window.addEventListener(
      "resize",
      function () {
        if (heroZoomDisabled()) {
          hideHeroZoom();
        }
      },
      { passive: true }
    );
  }

  document.querySelectorAll(".faq__trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var id = btn.getAttribute("aria-controls");
      var panel = id ? document.getElementById(id) : null;
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) {
        if (expanded) {
          panel.setAttribute("hidden", "");
        } else {
          panel.removeAttribute("hidden");
        }
      }
    });
  });

  var appTrack = document.getElementById("appTrack");
  var appPrev = document.getElementById("appPrev");
  var appNext = document.getElementById("appNext");

  function scrollApp(dir) {
    if (!appTrack) return;
    var amount = Math.min(appTrack.offsetWidth * 0.85, 320);
    appTrack.scrollBy({ left: dir * amount, behavior: reducedMotion ? "auto" : "smooth" });
  }

  if (appPrev) appPrev.addEventListener("click", function () { scrollApp(-1); });
  if (appNext) appNext.addEventListener("click", function () { scrollApp(1); });

  var trustLogos = document.querySelector(".trust-bar__logos");

  function trimTrustLogos() {
    if (!trustLogos) return;
    var items = [].slice.call(trustLogos.querySelectorAll("li"));
    items.forEach(function (li) {
      li.classList.remove("trust-bar__logos-item--hidden");
      li.removeAttribute("aria-hidden");
    });

    var cs = window.getComputedStyle(trustLogos);
    var gap = parseFloat(cs.columnGap);
    if (isNaN(gap) || gap === 0) {
      var parts = (cs.gap || "").trim().split(/\s+/);
      gap = parseFloat(parts.length > 1 ? parts[1] : parts[0]) || 0;
    }

    var available = trustLogos.clientWidth;
    var widths = items.map(function (li) {
      return li.getBoundingClientRect().width;
    });

    var used = 0;
    var nVisible = 0;
    for (var i = 0; i < widths.length; i++) {
      var w = widths[i];
      var step = w + (nVisible > 0 ? gap : 0);
      if (used + step <= available + 1) {
        used += step;
        nVisible++;
      } else {
        break;
      }
    }

    for (var j = nVisible; j < items.length; j++) {
      items[j].classList.add("trust-bar__logos-item--hidden");
      items[j].setAttribute("aria-hidden", "true");
    }
  }

  if (trustLogos) {
    trimTrustLogos();
    if (typeof ResizeObserver !== "undefined") {
      var trustRo = new ResizeObserver(trimTrustLogos);
      trustRo.observe(trustLogos);
    } else {
      window.addEventListener("resize", trimTrustLogos);
    }
    window.addEventListener("load", trimTrustLogos);
  }

  var PROCESS_STEPS = [
    {
      short: "Raw Material",
      title: "High-Grade Raw Material Selection",
      text:
        "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
      bullets: ["PE100 grade material", "Optimal molecular weight distribution"],
      img: {
        src: "assets/hero-slider.jpg",
        alt: "Crew handling nets and equipment on deck",
      },
    },
    {
      short: "Extrusion",
      title: "Precision Single-Screw Extrusion",
      text:
        "Barrier screws and temperature-controlled zones melt polymer uniformly, delivering a smooth, void-free melt to the die for dimensional stability.",
      bullets: ["Stable mass flow", "Zone-wise temperature control"],
      img: {
        src: "assets/hero-slider.jpg",
        alt: "HDPE extrusion manufacturing",
      },
    },
    {
      short: "Cooling",
      title: "Controlled Cooling & Crystallization",
      text:
        "Calibrated cooling circuits manage crystallization so the pipe wall develops strength without internal stresses or ovality.",
      bullets: ["Even heat removal", "Controlled shrink profile"],
      img: {
        src: "assets/hero-slider.jpg",
        alt: "Pipe cooling on line",
      },
    },
    {
      short: "Sizing",
      title: "Vacuum Sizing & Wall Uniformity",
      text:
        "Vacuum sizing tanks hold outer diameter while internal pressure keeps the bore round—matching wall thickness to specification.",
      bullets: ["Tight OD tolerance", "Uniform wall thickness"],
      img: {
        src: "assets/hero-slider.jpg",
        alt: "Vacuum sizing tanks",
      },
    },
    {
      short: "Quality Control",
      title: "In-Line Quality Verification",
      text:
        "Ultrasonic gauging and vision checks run continuously so deviations are caught before material proceeds to finishing.",
      bullets: ["Wall thickness monitoring", "Surface defect screening"],
      img: {
        src: "assets/hero-slider.jpg",
        alt: "Quality control inspection",
      },
    },
    {
      short: "Marking",
      title: "Permanent Traceability Marking",
      text:
        "Laser or embossed markings record batch, standard, and production data for compliance and jobsite traceability.",
      bullets: ["Batch codes", "Standard references"],
      img: {
        src: "assets/hero-slider.jpg",
        alt: "Pipe marking line",
      },
    },
    {
      short: "Cutting",
      title: "Accurate Length Cutting",
      text:
        "Servo-controlled saws cut to ordered lengths with square ends, ready for coupling or field fusion.",
      bullets: ["Length accuracy", "Square cut ends"],
      img: {
        src: "assets/hero-slider.jpg",
        alt: "Pipe cutting station",
      },
    },
    {
      short: "Packaging",
      title: "Protective Packaging & Dispatch",
      text:
        "Coils and sticks are bundled and wrapped to prevent UV and impact damage through storage and transport to site.",
      bullets: ["UV-protective wrap", "Stable coil strapping"],
      img: {
        src: "assets/hero-slider.jpg",
        alt: "Packaged pipe coils",
      },
    },
  ];

  var processTabsRoot = document.getElementById("processTabs");
  var processStepPill = document.getElementById("processStepPill");
  var processPanelTitle = document.getElementById("processPanelTitle");
  var processPanelText = document.getElementById("processPanelText");
  var processPanelBullets = document.getElementById("processPanelBullets");
  var processPanelImg = document.getElementById("processPanelImg");
  var processPrev = document.getElementById("processPrev");
  var processNext = document.getElementById("processNext");
  var processTabButtons = processTabsRoot
    ? [].slice.call(processTabsRoot.querySelectorAll(".tabs__tab[data-process-idx]"))
    : [];
  var processIdx = 0;

  function setProcessStep(i) {
    var n = PROCESS_STEPS.length;
    if (!n || !processStepPill) return;
    processIdx = (i + n) % n;
    var step = PROCESS_STEPS[processIdx];

    processStepPill.textContent =
      "Step " + (processIdx + 1) + "/" + n + ": " + step.short;

    if (processPanelTitle) {
      processPanelTitle.textContent = step.title;
    }
    if (processPanelText) {
      processPanelText.textContent = step.text;
    }
    if (processPanelBullets) {
      processPanelBullets.innerHTML = "";
      step.bullets.forEach(function (line) {
        var li = document.createElement("li");
        li.textContent = line;
        processPanelBullets.appendChild(li);
      });
    }
    if (processPanelImg && step.img) {
      processPanelImg.src = step.img.src;
      processPanelImg.alt = step.img.alt;
    }

    processTabButtons.forEach(function (btn) {
      var idx = parseInt(btn.getAttribute("data-process-idx"), 10);
      var on = idx === processIdx;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });

    if (processPrev) {
      processPrev.disabled = processIdx <= 0;
    }
    if (processNext) {
      processNext.disabled = processIdx >= n - 1;
    }
  }

  if (processTabsRoot && processStepPill && PROCESS_STEPS.length) {
    processTabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-process-idx"), 10);
        if (!isNaN(idx)) setProcessStep(idx);
      });
    });
    if (processPrev) {
      processPrev.addEventListener("click", function () {
        setProcessStep(processIdx - 1);
      });
    }
    if (processNext) {
      processNext.addEventListener("click", function () {
        setProcessStep(processIdx + 1);
      });
    }
    setProcessStep(0);
  }

  var datasheetModal = document.getElementById("datasheetModal");
  var openDatasheetBtn = document.getElementById("openDatasheetModal");
  var closeDatasheetBtn = document.getElementById("closeDatasheetModal");
  var datasheetBackdrop = document.getElementById("datasheetModalBackdrop");
  var datasheetForm = document.getElementById("datasheetModalForm");
  var datasheetEmail = document.getElementById("datasheet-email");
  var datasheetSubmit = document.getElementById("datasheetSubmit");

  function openDatasheetModal() {
    if (!datasheetModal) return;
    datasheetModal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    if (datasheetEmail) {
      window.setTimeout(function () {
        datasheetEmail.focus();
      }, 10);
    }
    updateDatasheetSubmitState();
  }

  function closeDatasheetModal() {
    if (!datasheetModal) return;
    datasheetModal.setAttribute("hidden", "");
    document.body.style.overflow = "";
    if (openDatasheetBtn) {
      openDatasheetBtn.focus();
    }
  }

  function updateDatasheetSubmitState() {
    if (!datasheetEmail || !datasheetSubmit) return;
    var v = datasheetEmail.value.trim();
    datasheetSubmit.disabled = !(v.length && datasheetEmail.checkValidity());
  }

  if (datasheetModal && datasheetForm) {
    if (openDatasheetBtn) {
      openDatasheetBtn.addEventListener("click", function () {
        openDatasheetModal();
      });
    }
    if (closeDatasheetBtn) {
      closeDatasheetBtn.addEventListener("click", function () {
        closeDatasheetModal();
      });
    }
    if (datasheetBackdrop) {
      datasheetBackdrop.addEventListener("click", function () {
        closeDatasheetModal();
      });
    }
    if (datasheetEmail) {
      datasheetEmail.addEventListener("input", updateDatasheetSubmitState);
      datasheetEmail.addEventListener("change", updateDatasheetSubmitState);
    }
    datasheetForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!datasheetEmail || !datasheetEmail.checkValidity()) {
        updateDatasheetSubmitState();
        return;
      }
      datasheetForm.reset();
      if (datasheetSubmit) {
        datasheetSubmit.disabled = true;
      }
      closeDatasheetModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (datasheetModal && !datasheetModal.hasAttribute("hidden")) {
        closeDatasheetModal();
      }
    });
  }

  var callbackModal = document.getElementById("callbackModal");
  var openCallbackBtn = document.getElementById("openCallbackModal");
  var closeCallbackBtn = document.getElementById("closeCallbackModal");
  var callbackBackdrop = document.getElementById("callbackModalBackdrop");
  var callbackForm = document.getElementById("callbackModalForm");

  function openCallbackModal() {
    if (!callbackModal) return;
    callbackModal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    var name = document.getElementById("callback-name");
    if (name) {
      window.setTimeout(function () {
        name.focus();
      }, 10);
    }
  }

  function closeCallbackModal() {
    if (!callbackModal) return;
    callbackModal.setAttribute("hidden", "");
    document.body.style.overflow = "";
    if (openCallbackBtn) {
      openCallbackBtn.focus();
    }
  }

  if (callbackModal && callbackForm) {
    if (openCallbackBtn) {
      openCallbackBtn.addEventListener("click", function () {
        openCallbackModal();
      });
    }
    if (closeCallbackBtn) {
      closeCallbackBtn.addEventListener("click", function () {
        closeCallbackModal();
      });
    }
    if (callbackBackdrop) {
      callbackBackdrop.addEventListener("click", function () {
        closeCallbackModal();
      });
    }
    callbackForm.addEventListener("submit", function (e) {
      e.preventDefault();
      callbackForm.reset();
      closeCallbackModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !callbackModal || callbackModal.hasAttribute("hidden")) {
        return;
      }
      closeCallbackModal();
    });
  }
})();
