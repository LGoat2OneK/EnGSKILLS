/* EnGSKILLS — catalogue logic. */

(function () {
  "use strict";

  const TOTAL = SKILLS.length;
  const CATS_BY_ID = new Map(CATS.map(function (c) { return [c.id, c]; }));

  const shelf = document.getElementById("shelf");
  const chipsEl = document.getElementById("chips");
  const searchEl = document.getElementById("search");
  const countEl = document.getElementById("result-count");
  const clearBtn = document.getElementById("clear-filter");
  const emptyEl = document.getElementById("empty");
  const dialog = document.getElementById("dialog");

  const state = { cat: "all", q: "" };

  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let dialogTween = null;
  let closeGuard = null;
  let refreshTimer = null;

  function prefersReduced() {
    return motionQuery.matches;
  }

  function queueRefresh() {
    if (!hasGsap || prefersReduced()) return;
    if (refreshTimer) clearTimeout(refreshTimer);
    refreshTimer = setTimeout(function () {
      refreshTimer = null;
      window.ScrollTrigger.refresh();
    }, 120);
  }

  function countFor(catId) {
    return SKILLS.filter(function (s) { return s.cat === catId; }).length;
  }

  function pad(n, width) {
    return String(n).padStart(width, "0");
  }

  /* ——— Filter chips ——— */

  function makeChip(id, label, count) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.dataset.cat = id;
    b.setAttribute("aria-pressed", String(id === state.cat));

    const labelSpan = document.createElement("span");
    labelSpan.className = "chip-label";
    labelSpan.textContent = label;

    const countSpan = document.createElement("span");
    countSpan.className = "chip-count";
    countSpan.textContent = String(count);

    b.appendChild(labelSpan);
    b.appendChild(countSpan);
    return b;
  }

  chipsEl.appendChild(makeChip("all", "All", TOTAL));
  CATS.forEach(function (cat) {
    chipsEl.appendChild(makeChip(cat.id, cat.short, countFor(cat.id)));
  });

  chipsEl.addEventListener("click", function (e) {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    state.cat = chip.dataset.cat;
    apply({ pulse: true });
  });

  /* ——— Sections and cards ——— */

  function makeCard(skill, cat) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.dataset.n = String(skill.n);
    card.dataset.cat = skill.cat;
    card.dataset.search = [
      skill.name,
      skill.id,
      skill.desc,
      skill.builds.join(" "),
      cat.label
    ].join(" ").toLowerCase();

    const top = document.createElement("span");
    top.className = "card-top";

    const index = document.createElement("span");
    index.className = "card-index";
    index.textContent = "No. " + pad(skill.n, 3);
    top.appendChild(index);

    const name = document.createElement("span");
    name.className = "card-name";
    name.textContent = skill.name;

    const desc = document.createElement("span");
    desc.className = "card-desc";
    desc.textContent = skill.desc;

    const id = document.createElement("span");
    id.className = "card-id";

    const idLabel = document.createElement("span");
    idLabel.className = "id-label";
    idLabel.textContent = "ID ";

    const idValue = document.createElement("span");
    idValue.className = "id-value";
    idValue.textContent = skill.id;

    id.appendChild(idLabel);
    id.appendChild(idValue);

    const builds = document.createElement("span");
    builds.className = "card-builds";
    skill.builds.forEach(function (item) {
      const tag = document.createElement("span");
      tag.className = "build";
      tag.textContent = item;
      builds.appendChild(tag);
    });

    card.appendChild(top);
    card.appendChild(name);
    card.appendChild(desc);
    card.appendChild(id);
    card.appendChild(builds);

    card.setAttribute("aria-label", skill.name + " — open spec");
    return card;
  }

  CATS.forEach(function (cat, idx) {
    const section = document.createElement("section");
    section.className = "cat-section";
    section.id = "cat-" + cat.id;
    section.dataset.cat = cat.id;
    section.style.setProperty("--tint-light", cat.accent);
    section.style.setProperty("--tint-dark", cat.accentDark || cat.accent);

    const head = document.createElement("header");
    head.className = "cat-head";

    const num = document.createElement("span");
    num.className = "cat-num";
    num.textContent = pad(idx + 1, 2);

    const title = document.createElement("h2");
    title.className = "cat-title";
    title.textContent = cat.label;

    const count = document.createElement("span");
    count.className = "cat-count";
    count.textContent = countFor(cat.id) + " skills";

    head.appendChild(num);
    head.appendChild(title);
    head.appendChild(count);

    const grid = document.createElement("div");
    grid.className = "grid";

    SKILLS
      .filter(function (s) { return s.cat === cat.id; })
      .forEach(function (s) { grid.appendChild(makeCard(s, cat)); });

    section.appendChild(head);
    section.appendChild(grid);
    shelf.appendChild(section);
  });

  /* ——— Filtering ——— */

  function apply(opts) {
    const q = state.q.trim().toLowerCase();
    const wasEmpty = !emptyEl.hidden;
    let visible = 0;

    const cards = shelf.querySelectorAll(".card");
    cards.forEach(function (card) {
      const okCat = state.cat === "all" || card.dataset.cat === state.cat;
      const okQuery = q === "" || card.dataset.search.indexOf(q) !== -1;
      const show = okCat && okQuery;
      card.hidden = !show;
      if (show) visible += 1;
    });

    shelf.querySelectorAll(".cat-section").forEach(function (section) {
      section.hidden = !section.querySelector(".card:not([hidden])");
    });

    countEl.textContent = visible === TOTAL
      ? "Showing all " + TOTAL + " skills"
      : "Showing " + visible + " of " + TOTAL + " skills";

    clearBtn.hidden = state.cat === "all" && state.q.trim() === "";
    emptyEl.hidden = visible !== 0;

    chipsEl.querySelectorAll(".chip").forEach(function (chip) {
      chip.setAttribute("aria-pressed", String(chip.dataset.cat === state.cat));
    });

    if (!emptyEl.hidden && wasEmpty && hasGsap && !prefersReduced()) {
      window.gsap.fromTo(emptyEl, { autoAlpha: 0, y: 10 }, {
        autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out",
        clearProps: "transform,opacity,visibility"
      });
    }

    if (opts && opts.pulse) pulseVisibleCards();
    queueRefresh();
  }

  function reset() {
    state.cat = "all";
    state.q = "";
    searchEl.value = "";
    apply({ pulse: true });
    searchEl.focus();
  }

  searchEl.addEventListener("input", function () {
    state.q = searchEl.value;
    apply();
  });

  clearBtn.addEventListener("click", reset);
  document.getElementById("empty-clear").addEventListener("click", reset);

  /* ——— Keyboard shortcuts ——— */

  document.addEventListener("keydown", function (e) {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag);

    if (e.key === "/" && !typing) {
      e.preventDefault();
      searchEl.focus();
      searchEl.select();
    }

    if (e.key === "Escape" && document.activeElement === searchEl) {
      searchEl.blur();
    }
  });

  /* ——— Detail dialog ——— */

  const dialogCat = document.getElementById("dialog-cat");
  const dialogIndex = document.getElementById("dialog-index");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogDesc = document.getElementById("dialog-desc");
  const dialogBuilds = document.getElementById("dialog-builds");
  const copyBtn = document.getElementById("copy-id");
  const copySkillIdBtn = document.getElementById("copy-skill-id");

  function openSkill(n) {
    const skill = SKILLS.find(function (s) { return s.n === n; });
    if (!skill) return;

    const cat = CATS_BY_ID.get(skill.cat);
    dialog.style.setProperty("--tint-light", cat.accent);
    dialog.style.setProperty("--tint-dark", cat.accentDark || cat.accent);

    dialogCat.textContent = cat.label;
    dialogIndex.textContent = "Skill No. " + pad(skill.n, 3) + " · " + cat.label;
    dialogTitle.textContent = skill.name;
    dialogDesc.textContent = skill.desc;

    dialogBuilds.textContent = "";
    skill.builds.forEach(function (item) {
      const tag = document.createElement("span");
      tag.className = "build";
      tag.textContent = item;
      dialogBuilds.appendChild(tag);
    });

    copyBtn.dataset.copy = skill.name;
    copyBtn.textContent = "Copy name";
    copySkillIdBtn.dataset.copy = skill.id;
    copySkillIdBtn.textContent = "Copy ID";
    document.getElementById("dialog-id-value").textContent = skill.id;

    if (dialogTween) {
      dialogTween.kill();
      dialogTween = null;
      window.gsap.set(dialog, { clearProps: "transform,opacity,visibility" });
    }

    if (closeGuard) {
      clearTimeout(closeGuard);
      closeGuard = null;
    }

    dialog.showModal();
    animateDialogIn();
  }

  shelf.addEventListener("click", function (e) {
    const card = e.target.closest(".card");
    if (!card) return;
    openSkill(Number(card.dataset.n));
  });

  function closeDialog() {
    if (!dialog.open) return;

    if (hasGsap) {
      const reduced = prefersReduced();

      if (dialogTween) dialogTween.kill();
      if (closeGuard) clearTimeout(closeGuard);

      dialogTween = window.gsap.to(dialog, {
        autoAlpha: 0,
        y: reduced ? 0 : 10,
        scale: reduced ? 1 : 0.99,
        duration: reduced ? 0.16 : 0.2,
        ease: "power2.in",
        onComplete: function () {
          clearTimeout(closeGuard);
          closeGuard = null;
          dialog.close();
          dialogTween = null;
          window.gsap.set(dialog, { clearProps: "transform,opacity,visibility" });
        }
      });

      closeGuard = setTimeout(function () {
        closeGuard = null;
        if (!dialog.open) return;
        if (dialogTween) {
          dialogTween.kill();
          dialogTween = null;
        }
        dialog.close();
        window.gsap.set(dialog, { clearProps: "transform,opacity,visibility" });
      }, 500);
    } else {
      if (closeGuard) {
        clearTimeout(closeGuard);
        closeGuard = null;
      }
      dialog.close();
    }
  }

  document.getElementById("dialog-close").addEventListener("click", closeDialog);
  document.getElementById("dialog-done").addEventListener("click", closeDialog);

  dialog.addEventListener("cancel", function (e) {
    e.preventDefault();
    closeDialog();
  });

  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) closeDialog();
  });

  function legacyCopy(text, anchor) {
    const dialogHost = anchor && anchor.closest ? anchor.closest("dialog[open]") : null;
    const host = dialogHost || document.body;
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.setAttribute("aria-hidden", "true");
    area.setAttribute("tabindex", "-1");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "-9999px";
    area.style.width = "1px";
    area.style.height = "1px";
    area.style.opacity = "0";
    area.style.pointerEvents = "none";
    host.appendChild(area);
    area.focus({ preventScroll: true });
    area.select();
    area.setSelectionRange(0, text.length);

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (err) {
      copied = false;
    }

    area.remove();
    if (typeof area.blur === "function") area.blur();
    return copied;
  }

  async function writeClipboard(text, anchor) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        /* Fall through to the selection-based path. */
      }
    }
    return legacyCopy(text, anchor);
  }

  function wireCopyButton(button, defaultLabel) {
    button.addEventListener("click", async function () {
      const text = button.dataset.copy || "";
      if (!text) return;
      const copied = await writeClipboard(text, button);
      button.textContent = copied ? "Copied" : "Copy failed";
      setTimeout(function () {
        button.textContent = defaultLabel;
      }, 1400);
    });
  }

  wireCopyButton(copyBtn, "Copy name");
  wireCopyButton(copySkillIdBtn, "Copy ID");

  /* ——— Surprise me ——— */

  document.getElementById("surprise").addEventListener("click", function () {
    const pick = SKILLS[Math.floor(Math.random() * SKILLS.length)];
    openSkill(pick.n);
  });

  /* ——— Theme ——— */

  const themeBtn = document.getElementById("theme-toggle");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function syncThemeButton() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    themeBtn.setAttribute("aria-label", label);
    themeBtn.title = label;
  }

  function setTheme(mode, persist) {
    document.documentElement.setAttribute("data-theme", mode);
    if (persist) {
      try { localStorage.setItem("shelf-theme", mode); } catch (err) {}
    }
    syncThemeButton();
    animateThemeIcon();
  }

  themeBtn.addEventListener("click", function () {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    setTheme(dark ? "light" : "dark", true);
  });

  if (typeof systemDark.addEventListener === "function") {
    systemDark.addEventListener("change", function (e) {
      let saved = null;
      try { saved = localStorage.getItem("shelf-theme"); } catch (err) {}
      if (!saved) setTheme(e.matches ? "dark" : "light", false);
    });
  }

  syncThemeButton();

  /* ——— Footer year ——— */

  document.getElementById("year").textContent = String(new Date().getFullYear());

  /* ——— Motion ——— */

  function animateHero() {
    if (!hasGsap) return;

    const reduced = prefersReduced();
    window.__engsIntro = true;
    document.documentElement.classList.remove("intro-pending");

    if (reduced) {
      window.gsap.timeline({ defaults: { ease: "power1.out", duration: 0.35 } })
        .from(".masthead-top", { autoAlpha: 0, duration: 0.3 })
        .from(".masthead h1", { autoAlpha: 0 }, "-=0.2")
        .from(".masthead .lede", { autoAlpha: 0 }, "-=0.18")
        .from(".stats .stat", { autoAlpha: 0, stagger: 0.04 }, "-=0.18")
        .from(".byline", { autoAlpha: 0 }, "-=0.16");
      return;
    }

    window.gsap.timeline({ defaults: { ease: "power3.out", duration: 0.6 } })
      .from(".masthead-top", { autoAlpha: 0, y: -10, duration: 0.45 })
      .from(".masthead h1", { autoAlpha: 0, y: 22 }, "-=0.18")
      .from(".masthead .lede", { autoAlpha: 0, y: 14 }, "-=0.38")
      .from(".stats .stat", { autoAlpha: 0, y: 10, stagger: 0.06 }, "-=0.32")
      .from(".byline", { autoAlpha: 0, y: 10 }, "-=0.3");
  }

  function animateThemeIcon() {
    if (!hasGsap || prefersReduced()) return;
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const icon = themeBtn.querySelector(dark ? ".icon-sun" : ".icon-moon");
    if (!icon) return;

    window.gsap.fromTo(icon, { rotation: -35, autoAlpha: 0 }, {
      rotation: 0,
      autoAlpha: 1,
      duration: 0.32,
      ease: "back.out(1.8)",
      clearProps: "transform,opacity,visibility"
    });
  }

  function animateDialogIn() {
    if (!hasGsap) return;

    const reduced = prefersReduced();

    window.gsap.fromTo(dialog, {
      autoAlpha: 0,
      y: reduced ? 0 : 16,
      scale: reduced ? 1 : 0.985
    }, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: reduced ? 0.2 : 0.34,
      ease: "power3.out",
      clearProps: "transform,opacity,visibility"
    });

    const items = dialog.querySelectorAll(
      ".dialog-top, .dialog-index, .dialog-title, .dialog-desc, .dialog-id, .dialog-block, .dialog-foot"
    );

    window.gsap.fromTo(items, { autoAlpha: 0, y: reduced ? 0 : 8 }, {
      autoAlpha: 1,
      y: 0,
      duration: reduced ? 0.2 : 0.3,
      ease: "power2.out",
      stagger: reduced ? 0.015 : 0.028,
      delay: reduced ? 0 : 0.05,
      overwrite: "auto",
      clearProps: "transform,opacity,visibility"
    });
  }

  function pulseVisibleCards() {
    if (!hasGsap) return;

    const reduced = prefersReduced();
    const viewH = window.innerHeight;
    const cards = Array.prototype.filter.call(
      shelf.querySelectorAll(".card:not([hidden])"),
      function (card) {
        const rect = card.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < viewH;
      }
    );

    if (!cards.length) return;

    window.gsap.fromTo(cards, { autoAlpha: 0, y: reduced ? 0 : 10 }, {
      autoAlpha: 1,
      y: 0,
      duration: reduced ? 0.2 : 0.32,
      ease: "power2.out",
      stagger: reduced ? 0.008 : 0.012,
      overwrite: "auto",
      clearProps: "transform,opacity,visibility"
    });
  }

  function initMotion() {
    if (!hasGsap) return false;

    const reduced = prefersReduced();

    window.gsap.registerPlugin(window.ScrollTrigger);
    document.documentElement.classList.add("gsap-ready");

    window.gsap.set(".card", { autoAlpha: 0, y: reduced ? 0 : 16 });
    window.gsap.set(".cat-head", { autoAlpha: 0, y: reduced ? 0 : 10 });

    window.ScrollTrigger.batch(".cat-head", {
      start: "top 94%",
      once: true,
      onEnter: function (batch) {
        window.gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: reduced ? 0.25 : 0.45,
          ease: "power2.out",
          stagger: reduced ? 0.03 : 0.06,
          overwrite: "auto",
          clearProps: "transform,opacity,visibility"
        });
      }
    });

    window.ScrollTrigger.batch(".card", {
      start: "top 94%",
      once: true,
      onEnter: function (batch) {
        window.gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: reduced ? 0.3 : 0.5,
          ease: "power2.out",
          stagger: reduced ? 0.02 : 0.04,
          overwrite: "auto",
          clearProps: "transform,opacity,visibility"
        });
      }
    });

    animateHero();
    return true;
  }

  const sections = shelf.querySelectorAll(".cat-section");
  const motionReady = initMotion();

  if (!motionReady) {
    document.documentElement.classList.remove("intro-pending");

    if ("IntersectionObserver" in window && !prefersReduced()) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.04 });

      sections.forEach(function (section) { io.observe(section); });
    } else {
      sections.forEach(function (section) { section.classList.add("in"); });
    }
  }

  /* ——— Boot ——— */
  apply();
})();
