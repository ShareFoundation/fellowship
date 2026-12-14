/* SHARE Fellowship — page logic. Content lives in js/data.js; you should not need to edit this file. */
(function () {
  "use strict";

  var DATA = window.FELLOWSHIP || { years: {} };
  var COLORS = ["#a4d7e7", "#ff3366", "#ffd545", "#00adee", "#f07f2e"];
  var allYears = Object.keys(DATA.years).sort(function (a, b) { return a - b; }); // oldest first, like on the sketch
  var isSoon = function (y) { return !!DATA.years[y].comingSoon; };
  var years = allYears.filter(function (y) { return !isSoon(y); }).reverse(); // open years, newest first
  var currentYear = null;

  var $ = function (id) { return document.getElementById(id); };
  var yearsNav = $("years"), cards = $("cards"), listView = $("list-view"), profileView = $("profile-view"), workView = $("work-view"), aboutView = $("about-view");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Make web addresses clickable (text is escaped first)
  function linkify(html) {
    return html.replace(/https?:\/\/[^\s<)]+[^\s<).,;:!?]/g, function (u) {
      return '<a href="' + u + '" target="_blank" rel="noopener">' + u + '</a>';
    });
  }
  // Inline marks: [text](https://link), **bold**, [^3] = footnote number
  function inline(s) {
    var keep = [];
    var html = esc(s).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, function (m, t, u) {
      keep.push('<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>');
      return "\u0000" + (keep.length - 1) + "\u0000";
    });
    html = linkify(html).replace(/\u0000(\d+)\u0000/g, function (m, i) { return keep[i]; });
    return html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\[\^(\d+)\]/g, '<sup class="fn">$1</sup>');
  }
  // Blank line = new paragraph. "# " = heading, "## " = subheading. Lines starting with "- " = bullet list.
  function paragraphs(text) {
    return String(text || "").split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean).map(function (p) {
      if (p.indexOf("# ") === 0) return "<h3>" + inline(p.slice(2)) + "</h3>";
      if (p.indexOf("## ") === 0) return "<h4>" + inline(p.slice(3)) + "</h4>";
      if (/^- /.test(p)) return "<ul>" + p.split(/\n(?=- )/).map(function (li) { return "<li>" + inline(li.slice(2).trim()) + "</li>"; }).join("") + "</ul>";
      return "<p>" + inline(p) + "</p>";
    }).join("");
  }
  function initials(name) {
    return String(name || "?").split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2).toUpperCase();
  }

  // Placeholder portrait: colored block, pixel squares and initials (used when "photo" is empty)
  function placeholder(f, i) {
    var c = COLORS[i % COLORS.length], seed = 0, sq = "";
    for (var k = 0; k < f.id.length; k++) seed = (seed * 31 + f.id.charCodeAt(k)) % 9973;
    for (var n = 0; n < 9; n++) {
      seed = (seed * 16807) % 2147483647;
      var x = (seed % 10) * 40, y = ((seed >> 4) % 8) * 40;
      sq += '<rect x="' + x + '" y="' + y + '" width="40" height="40" fill="#000" opacity="' + (n % 3 ? .08 : .16) + '"/>';
    }
    return '<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Photo placeholder for ' + esc(f.name) + '">' +
      '<rect width="400" height="320" fill="' + c + '"/>' + sq +
      '<circle cx="200" cy="300" r="120" fill="#000" opacity=".85"/>' +
      '<circle cx="200" cy="140" r="62" fill="#000" opacity=".85"/>' +
      '<text x="200" y="162" text-anchor="middle" font-family="Chakra Petch, monospace" font-weight="700" font-size="58" fill="' + c + '">' + esc(initials(f.name)) + '</text></svg>';
  }
  function photo(f, i) {
    return f.photo ? '<img src="' + esc(f.photo) + '" alt="Photo of ' + esc(f.name) + '" loading="lazy">' : placeholder(f, i);
  }

  function renderYears() {
    yearsNav.innerHTML = allYears.map(function (y) {
      if (isSoon(y)) return '<button class="year-btn soon" type="button" disabled aria-disabled="true">' + esc(y) + ' Coming Soon!</button>';
      return '<button class="year-btn" type="button" data-year="' + esc(y) + '" aria-current="' + (y === currentYear) + '">' + esc(y) + '</button>';
    }).join("");
  }

  function renderList(year) {
    var y = DATA.years[year] || { fellows: [] };
    $("year-title").textContent = year;
    $("year-intro").textContent = y.intro || "";
    if (!y.fellows.length) { cards.innerHTML = '<p class="empty">Fellows for ' + esc(year) + ' will be announced soon.</p>'; return; }
    cards.innerHTML = y.fellows.map(function (f, i) {
      return '<a class="card" href="#' + esc(year) + '-' + esc(f.id) + '" style="--i:' + i + ';--c:' + COLORS[i % COLORS.length] + '">' +
        '<div class="card-body"><h3 class="card-name">' + esc(f.name) + '</h3>' +
        (f.projectTitle ? '<p class="card-project">' + esc(f.projectTitle) + '</p>' : "") +
        '<span class="card-more">View profile <span>&rarr;</span></span></div></a>';
    }).join("");
  }

  // One accordion section: a pink title that opens and closes the text below it
  function section(title, html, open) {
    return '<details class="acc"' + (open ? ' open' : '') + '><summary><h3>' + esc(title) + '</h3><span class="acc-icon" aria-hidden="true"></span></summary>' +
      '<div class="acc-body">' + html + '</div></details>';
  }

  // Smooth open/close animation for the accordion
  document.addEventListener("click", function (e) {
    var sum = e.target.closest(".acc > summary");
    if (!sum || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    var d = sum.parentNode, body = d.querySelector(".acc-body");
    if (d.dataset.busy) return;
    d.dataset.busy = "1";
    if (d.open) {
      body.style.height = body.scrollHeight + "px";
      requestAnimationFrame(function () { body.style.height = "0px"; body.style.opacity = "0"; });
      setTimeout(function () { d.open = false; body.style.height = body.style.opacity = ""; delete d.dataset.busy; }, 380);
    } else {
      d.open = true;
      var h = body.scrollHeight;
      body.style.height = "0px"; body.style.opacity = "0";
      requestAnimationFrame(function () { body.style.height = h + "px"; body.style.opacity = "1"; });
      setTimeout(function () { body.style.height = body.style.opacity = ""; delete d.dataset.busy; }, 380);
    }
  });

  function renderProfile(year, f, i) {
    var work = f.work ? '<a class="output-btn work-btn" href="#' + esc(year) + '-' + esc(f.id) + '/work">' + esc(f.work.linkLabel || "View full project") + ' <span aria-hidden="true">&rarr;</span></a>' : "";
    var groups = (f.outputs || []).length ? '<div class="downloads"><h3 class="downloads-title">' + esc(f.outputsTitle || "Downloads") + '</h3>' +
      f.outputs.map(function (g) {
        return '<div class="dl-group"><p class="dl-group-name">' + esc(g.group) + '</p><div class="dl-links">' +
          (g.links || []).map(function (l) {
            return '<a class="dl-link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' <span aria-hidden="true">&#8599;</span></a>';
          }).join("") + '</div></div>';
      }).join("") + '</div>' : "";
    var out = f.outputUrl ? '<a class="output-btn" href="' + esc(f.outputUrl) + '" target="_blank" rel="noopener">' + esc(f.outputLabel || "See the final output") + ' <span aria-hidden="true">&#8599;</span></a>' : "";
    var pic = f.photo ? '<div class="profile-photo" style="--c:' + COLORS[i % COLORS.length] + '">' + photo(f, i) + '</div>' : "";
    $("profile").className = "profile" + (f.photo ? "" : " no-photo");
    $("profile").innerHTML = pic +
      '<div class="profile-text">' +
        '<h2 class="profile-name">' + esc(f.name) + '</h2>' +
        (f.from ? '<p class="profile-from">' + esc(f.from) + '</p>' : "") +
        section("Short bio", paragraphs(f.bio), false) +
        section("Project description", (f.projectTitle ? '<p class="profile-project-title">' + esc(f.projectTitle) + '</p>' : "") + paragraphs(f.project), true) +
        (work || out ? '<div class="profile-links">' + work + out + '</div>' : "") +
        groups +
      '</div>';
    $("back").setAttribute("href", "#" + year);
    document.title = f.name + " — SHARE Digital Security Fellowship " + year;
  }

  // One picture (or a row of pictures) with a caption, inside the work page
  function figure(b) {
    var imgs = (b.images || []).map(function (im) {
      return '<img src="' + esc(im.src) + '" alt="' + esc(im.alt || "") + '" loading="lazy">';
    }).join("");
    return '<figure class="work-fig' + (b.images && b.images.length > 1 ? " pair" : "") + (b.size ? " " + esc(b.size) : "") + '">' +
      '<div class="work-fig-imgs">' + imgs + '</div>' +
      (b.caption ? '<figcaption>' + esc(b.caption) + '</figcaption>' : "") + '</figure>';
  }

  // The separate page for a fellow's work: hero picture, title, then text and pictures in order
  function renderWork(year, f, i) {
    var w = f.work, c = COLORS[i % COLORS.length];
    var body = (w.body || []).map(function (b) {
      return typeof b === "string" ? paragraphs(b) : figure(b);
    }).join("");
    $("work").innerHTML =
      (w.hero ? '<figure class="work-hero" style="--c:' + c + '"><img src="' + esc(w.hero.src) + '" alt="' + esc(w.hero.alt || "") + '">' +
        (w.hero.caption ? '<figcaption>' + esc(w.hero.caption) + '</figcaption>' : "") + '</figure>' : "") +
      '<header class="work-head"><h2 class="work-title">' + esc(w.title || f.projectTitle) + '</h2>' +
        '<p class="work-author">' + esc(w.author || f.name) + '</p></header>' +
      '<div class="work-body">' + body +
        (w.notes && w.notes.length ? '<section class="work-notes"><h3>Notes</h3><ol>' + w.notes.map(function (n) { return "<li>" + inline(n) + "</li>"; }).join("") + '</ol></section>' : "") +
      '</div>';
    $("work-back").setAttribute("href", "#" + year + "-" + f.id);
    $("work-back-text").textContent = f.name;
    document.title = (w.title || f.projectTitle) + " — " + f.name + " — SHARE Digital Security Fellowship";
  }

  // Fade the old view out, then show the new one (CSS does the fade-in)
  function swap(show, hide, fill) {
    var views = [listView, profileView, workView, aboutView];
    var visible = views.filter(function (v) { return !v.hidden && v !== show; })[0] || (!show.hidden ? show : null);
    var done = function () {
      fill();
      views.forEach(function (v) { if (v !== show) v.hidden = true; });
      show.hidden = false;
      show.classList.remove("leaving");
      // restart the entry animation
      show.style.animation = "none"; void show.offsetWidth; show.style.animation = "";
    };
    if (visible && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      visible.classList.add("leaving");
      setTimeout(function () { visible.classList.remove("leaving"); done(); }, 220);
    } else { done(); }
  }

  // The "About the Fellowship" page
  function renderAbout() {
    var ab = DATA.about || {};
    $("about").innerHTML = '<h2 class="about-title">' + esc(ab.title || "About the Fellowship") + '</h2>' +
      '<div class="about-body">' + paragraphs(ab.text) + '</div>';
    document.title = (ab.title || "About the Fellowship") + " — SHARE Digital Security Fellowship";
  }

  // Routes: "#about" = About the Fellowship, "#2026" = list for a year, "#2026-fellow-id" = profile, "#2026-fellow-id/work" = work page
  function route() {
    var hash = decodeURIComponent(location.hash.slice(1));
    $("about-link").setAttribute("aria-current", hash === "about" ? "page" : "false");
    if (hash === "about") {
      currentYear = null;
      renderYears();
      swap(aboutView, listView, renderAbout);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    var m = hash.match(/^(\d{4})(?:-(.+))?$/);
    var year = m && DATA.years[m[1]] && !isSoon(m[1]) ? m[1] : years[0];
    var id = m && m[2], isWork = false;
    if (id && /\/work$/.test(id)) { id = id.replace(/\/work$/, ""); isWork = true; }
    var changedYear = year !== currentYear;
    currentYear = year;
    renderYears();

    var list = DATA.years[year] ? DATA.years[year].fellows : [];
    var idx = id ? list.findIndex(function (f) { return f.id === id; }) : -1;

    if (idx > -1 && isWork && list[idx].work) {
      swap(workView, profileView, function () { renderWork(year, list[idx], idx); });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (idx > -1) {
      swap(profileView, listView, function () { renderProfile(year, list[idx], idx); });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.title = "SHARE Digital Security Fellowship " + year;
      if (changedYear || listView.hidden) swap(listView, profileView, function () { renderList(year); });
    }
  }

  yearsNav.addEventListener("click", function (e) {
    var b = e.target.closest(".year-btn");
    if (b) location.hash = b.dataset.year;
  });
  window.addEventListener("hashchange", route);

  if (!years.length) { cards.innerHTML = '<p class="empty">No fellows yet.</p>'; return; }
  route();
})();
