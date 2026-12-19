/* The Facets - a discover-me hunt across the site.
   Six clues are placed on different pages as <span class="lens-clue" data-lens="id"></span>.
   Finding all six unlocks a "work with me" invite. Progress persists in localStorage.
   Self-contained: no dependencies, injects its own styles. */
(function () {
  "use strict";
  var KEY = "pj-lenses-v1";

  var LENSES = [
    {
      id: "engineer",
      name: "The Engineer",
      line: "My foundations were technical - classes ten to twelve at Venkateshwar International School, then a B.Tech at VIT Vellore, with a ham-radio licence along the way. I still reach for how a thing actually works.",
      want: "I want to build tools people can open up, not just use.",
      hint: "among the early years",
      href: "/journey/",
    },
    {
      id: "designer",
      name: "The Designer",
      line: "At Srishti, during my MDes, I learned to start from the person, not the product - and to build the things I designed.",
      want: "I want to design technology that fits the life it lands in.",
      hint: "among the code",
      href: "/repositories/",
    },
    {
      id: "entrepreneur",
      name: "The Entrepreneur",
      line: "I have started things, and stood next to things I didn't start. The instinct never left.",
      want: "I want to build something that outlives me.",
      hint: "among the universes I didn't enter",
      href: "/adjacent/",
    },
    {
      id: "repairer",
      name: "The Repairer",
      line: "My research is repair: keeping what expert hands know from walking out the door.",
      want: "I want to help communities keep their knowledge alive.",
      hint: "among the publications",
      href: "/publications/",
    },
    {
      id: "privacy",
      name: "The Privacy Researcher",
      line: 'I also work on usable privacy. At Srishti, during my MDes, I ran "Designing for Privacy in South Asia" - asking how people actually protect themselves, not how policy assumes they do.',
      want: "I want privacy that works for people, not just on paper.",
      hint: "among the writing",
      href: "/blog/",
    },
    {
      id: "community",
      name: "The Community-Builder",
      line: "I build rooms for other people to arrive in - SIGCHI, India HCI, WideOpenEars.",
      want: "I want the field to hear the voices it usually misses.",
      hint: "among the people",
      href: "/people/",
    },
    {
      id: "dreamer",
      name: "The Dreamer",
      line: "I am drawn to too many things, and I have made peace with that. The roads I didn't take are on this site too.",
      want: "I want a life that connects the dots backward into something whole.",
      hint: "where the site begins",
      href: "/",
    },
  ];
  var byId = {};
  LENSES.forEach(function (l) {
    byId[l.id] = l;
  });

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch (e) {
      return [];
    }
  }
  function save(a) {
    try {
      localStorage.setItem(KEY, JSON.stringify(a));
    } catch (e) {}
  }
  var found = load();
  function has(id) {
    return found.indexOf(id) !== -1;
  }

  // ---- styles ----
  var css =
    "" +
    ".lens-clue{display:inline-block;width:14px;height:14px;border-radius:50%;cursor:pointer;vertical-align:middle;margin:0 6px;position:relative;" +
    "background:#14b8a6;opacity:.95;box-shadow:0 0 0 0 rgba(20,184,166,.5);transition:transform .2s;animation:lensPulse 2.4s ease-out infinite;}" +
    ".lens-clue:hover{transform:scale(1.28);}" +
    ".lens-clue.found{background:#22c55e;animation:none;box-shadow:none;}" +
    "@keyframes lensPulse{0%{box-shadow:0 0 0 0 rgba(20,184,166,.5)}70%{box-shadow:0 0 0 10px rgba(20,184,166,0)}100%{box-shadow:0 0 0 0 rgba(20,184,166,0)}}" +
    "@media (prefers-reduced-motion: reduce){.lens-clue{animation:none}}" +
    "#lens-hud{position:fixed;right:16px;bottom:16px;z-index:9998;font-family:inherit;}" +
    "#lens-hud .toggle{display:inline-flex;align-items:center;gap:8px;background:var(--global-card-bg-color,#fff);color:var(--global-text-color,#1a1d2e);" +
    "border:1px solid var(--global-divider-color,#e2e5ef);border-radius:999px;padding:8px 14px;font-size:.85rem;cursor:pointer;box-shadow:0 6px 20px rgba(10,15,30,.14);}" +
    "#lens-hud .toggle:hover{border-color:var(--global-theme-color,#14b8a6);}" +
    "#lens-hud .ring{width:12px;height:12px;border-radius:50%;border:2px solid var(--global-theme-color,#14b8a6);position:relative;}" +
    "#lens-panel{position:fixed;right:16px;bottom:64px;width:340px;max-width:calc(100vw - 32px);max-height:76vh;overflow:auto;z-index:9999;" +
    "background:var(--global-card-bg-color,#fff);color:var(--global-text-color,#1a1d2e);border:1px solid var(--global-divider-color,#e2e5ef);" +
    "border-radius:16px;box-shadow:0 18px 50px rgba(10,15,30,.28);padding:18px;display:none;}" +
    "#lens-panel.open{display:block;}" +
    "#lens-panel h3{margin:0 0 4px;font-size:1.05rem;}" +
    "#lens-panel .sub{color:var(--global-text-color,#6b7490);opacity:.75;font-size:.84rem;margin:0 0 12px;line-height:1.5;}" +
    "#lens-panel .slot{border:1px solid var(--global-divider-color,#e2e5ef);border-radius:12px;padding:10px 12px;margin-bottom:9px;}" +
    "#lens-panel .slot.locked{opacity:.6;}" +
    "#lens-panel .slot .nm{font-weight:700;font-size:.92rem;display:flex;align-items:center;gap:7px;}" +
    "#lens-panel .slot .ln{font-size:.85rem;line-height:1.5;margin-top:5px;}" +
    "#lens-panel .slot .wn{font-size:.82rem;line-height:1.5;margin-top:5px;font-style:italic;opacity:.85;}" +
    "#lens-panel .slot a{color:var(--global-theme-color,#14b8a6);}" +
    "#lens-panel .dot{width:9px;height:9px;border-radius:50%;flex:0 0 auto;}" +
    "#lens-panel .invite{margin-top:6px;border-top:1px dashed var(--global-divider-color,#e2e5ef);padding-top:14px;}" +
    "#lens-panel .invite.locked{opacity:.5;}" +
    "#lens-panel .invite h4{margin:0 0 6px;font-size:.98rem;}" +
    "#lens-panel .invite p{font-size:.86rem;line-height:1.6;margin:0 0 10px;}" +
    "#lens-panel .cta{display:inline-block;background:var(--global-theme-color,#14b8a6);color:#fff;text-decoration:none;border-radius:999px;padding:7px 14px;font-size:.85rem;margin:4px 8px 4px 0;}" +
    "#lens-panel .cta.alt{background:transparent;color:var(--global-theme-color,#14b8a6);border:1px solid var(--global-theme-color,#14b8a6);}" +
    "#lens-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(20px);z-index:10000;opacity:0;pointer-events:none;" +
    "background:var(--global-card-bg-color,#fff);color:var(--global-text-color,#1a1d2e);border:1px solid var(--global-divider-color,#e2e5ef);" +
    "border-left:4px solid var(--global-theme-color,#14b8a6);border-radius:12px;box-shadow:0 14px 40px rgba(10,15,30,.26);padding:12px 16px;max-width:360px;transition:opacity .3s,transform .3s;}" +
    "#lens-toast.show{opacity:1;transform:translateX(-50%) translateY(0);}" +
    "#lens-toast .nm{font-weight:700;font-size:.92rem;}" +
    "#lens-toast .ln{font-size:.84rem;line-height:1.45;margin-top:4px;}" +
    "@media (prefers-reduced-motion: reduce){.lens-clue,#lens-toast{transition:none;}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  // ---- HUD ----
  var hud = document.createElement("div");
  hud.id = "lens-hud";
  hud.innerHTML = '<button class="toggle" aria-haspopup="true" aria-expanded="false"><span class="ring"></span><span class="lbl"></span></button>';
  var panel = document.createElement("div");
  panel.id = "lens-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "The Facets");
  document.body.appendChild(hud);
  document.body.appendChild(panel);
  var toggle = hud.querySelector(".toggle");

  function count() {
    return found.filter(function (id) {
      return byId[id];
    }).length;
  }
  function refreshHud() {
    hud.querySelector(".lbl").textContent = "facets " + count() + "/" + LENSES.length;
  }

  function renderPanel() {
    var done = count() === LENSES.length;
    var html = "";
    html += "<h3>The facets of me</h3>";
    html +=
      '<p class="sub">Most people see the surface. ' +
      LENSES.length +
      " facets of me are scattered across this site - find each one to see a different side of me." +
      (done ? "You found them all." : "Found " + count() + " of " + LENSES.length + ". Follow the hints.") +
      "</p>";
    LENSES.forEach(function (l) {
      if (has(l.id)) {
        html +=
          '<div class="slot"><div class="nm"><span class="dot" style="background:#22c55e"></span>' +
          l.name +
          '</div><div class="ln">' +
          l.line +
          '</div><div class="wn">' +
          l.want +
          "</div></div>";
      } else {
        html +=
          '<div class="slot locked"><div class="nm"><span class="dot" style="background:var(--global-divider-color,#cbd2e4)"></span>A facet to find</div>' +
          '<div class="ln">Look ' +
          l.hint +
          ' &middot; <a href="' +
          l.href +
          '">go there</a></div></div>';
      }
    });
    html +=
      '<div class="invite' +
      (done ? "" : " locked") +
      '">' +
      (done
        ? "<h4>Now - work with me</h4><p>You looked for all " +
          LENSES.length +
          '. That is exactly how it is to work with me: the more you look, the more there is. I am looking to work with people on repair, sustainability, knowledge and human-centred technology - across research, design and community. If any of these facets resonated, let\'s talk.</p><a class="cta" href="https://www.linkedin.com/in/pranjaljain1" target="_blank" rel="noopener">Connect on LinkedIn</a><a class="cta alt" href="https://medium.com/@jain-pranjal" target="_blank" rel="noopener">Read me on Medium</a>'
        : "<h4>&#128274; Work with me</h4><p>Find all " + LENSES.length + " facets to unlock this.</p>") +
      "</div>";
    panel.innerHTML = html;
  }

  function openPanel() {
    renderPanel();
    panel.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
  }
  function closePanel() {
    panel.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  toggle.addEventListener("click", function () {
    panel.classList.contains("open") ? closePanel() : openPanel();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closePanel();
  });
  document.addEventListener("click", function (e) {
    if (panel.classList.contains("open") && !panel.contains(e.target) && !hud.contains(e.target)) closePanel();
  });

  // ---- toast ----
  var toast = document.createElement("div");
  toast.id = "lens-toast";
  document.body.appendChild(toast);
  var toastTimer = null;
  function showToast(l, justCompleted) {
    toast.innerHTML =
      '<div class="nm">Facet found &middot; ' +
      l.name +
      '</div><div class="ln">' +
      l.line +
      (justCompleted ? "<br><br><strong>All " + LENSES.length + " found. Open the facets to see how to work with me.</strong>" : "") +
      "</div>";
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(
      function () {
        toast.classList.remove("show");
      },
      justCompleted ? 6500 : 4200
    );
  }

  function markFound(id) {
    if (!byId[id] || has(id)) return false;
    found.push(id);
    save(found);
    refreshHud();
    var done = count() === LENSES.length;
    showToast(byId[id], done);
    if (panel.classList.contains("open")) renderPanel();
    return true;
  }

  // ---- wire clue elements ----
  function wireClues() {
    var clues = document.querySelectorAll(".lens-clue[data-lens]");
    for (var i = 0; i < clues.length; i++) {
      (function (node) {
        var id = node.getAttribute("data-lens");
        if (!byId[id]) return;
        node.setAttribute("role", "button");
        node.setAttribute("tabindex", "0");
        node.setAttribute("aria-label", "A facet to find");
        node.setAttribute("title", "a facet to find");
        if (has(id)) node.classList.add("found");
        function hit(e) {
          e.preventDefault();
          e.stopPropagation();
          node.classList.add("found");
          markFound(id);
          openPanel();
        }
        node.addEventListener("click", hit);
        node.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") hit(e);
        });
      })(clues[i]);
    }
  }

  // ---- place each clue on its page, tucked into a natural spot ----
  var PLACE = [
    { id: "dreamer", match: ["/"], sel: ".post-title" },
    { id: "engineer", match: ["/journey/"], sel: ".journey-lead" },
    { id: "entrepreneur", match: ["/adjacent/"], sel: ".post-title" },
    { id: "designer", match: ["/repositories/"], sel: ".post-title" },
    { id: "repairer", match: ["/publications/"], sel: ".post-title" },
    { id: "privacy", match: ["/blog/"], sel: ".post-title" },
    { id: "community", match: ["/people/"], sel: ".post-title" },
  ];
  function pathNow() {
    var p = location.pathname.replace(/index\.html$/, "");
    if (p.length > 1 && p.charAt(p.length - 1) !== "/") p += "/";
    return p;
  }
  function placeClues() {
    var path = pathNow();
    PLACE.forEach(function (pl) {
      var hit = pl.match.some(function (m) {
        return m === "/" ? path === "/" : path === m || path.slice(-m.length) === m;
      });
      if (!hit) return;
      if (document.querySelector('.lens-clue[data-lens="' + pl.id + '"]')) return;
      var host =
        document.querySelector(pl.sel) || document.querySelector(".post-title") || document.querySelector("h1") || document.querySelector("h2");
      if (!host) return;
      var sp = document.createElement("span");
      sp.className = "lens-clue";
      sp.setAttribute("data-lens", pl.id);
      host.appendChild(sp);
    });
  }

  function init() {
    refreshHud();
    placeClues();
    wireClues();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
