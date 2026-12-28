/* SG 2027: what changes for you */
(function () {
  "use strict";

  var data = window.SG_DATA;
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  /* ---------- Theme ---------- */

  var root = document.documentElement;
  var themeBtn = $("theme-toggle");

  function applyTheme(theme) {
    root.dataset.theme = theme;
    var label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0f1113" : "#f4f1ea");
  }

  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");

  themeBtn.addEventListener("click", function () {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("sg2027-theme", next); } catch (e) {}
    applyTheme(next);
  });

  /* ---------- Data helpers ---------- */

  var changes = data.changes.slice().sort(function (a, b) { return a.order - b.order; });
  var audLabel = {};
  data.audiences.forEach(function (a) { audLabel[a.id] = a.label; });

  changes.forEach(function (c) {
    c._hay = [
      c.title, c.summary, c.who, c.dateLabel, c.note || "", c.status, c.source.name,
      c.affects.map(function (id) { return audLabel[id] || id; }).join(" "),
      c.keywords || ""
    ].concat(c.values.map(function (v) { return [v.label, v.old || "", v.new || ""].join(" "); }))
      .join(" | ").toLowerCase();
  });

  var ARROW = '<svg class="arrow" width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6h15M11.5 1.5 16 6l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var EXT = '<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M5 2h6v6M11 2 5.5 7.5M9 8v3H2V4h3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function cardHTML(c) {
    var tag = c.status === "expected" ? "Expected" : "Confirmed date";
    var vals = c.values.map(function (v) {
      var change = v.old
        ? '<span class="val-old">' + esc(v.old) + "</span>" + ARROW + '<span class="val-new">' + esc(v.new) + "</span>"
        : '<span class="val-new">' + esc(v.new) + "</span>";
      return '<div class="val"><span class="val-label">' + esc(v.label) + '</span><span class="val-change">' + change + "</span></div>";
    }).join("");

    return (
      '<article class="card change" data-id="' + esc(c.id) + '" data-status="' + esc(c.status) + '">' +
        '<div class="card-top">' +
          '<span class="date">' + esc(c.dateLabel) + "</span>" +
          '<span class="tag tag--' + esc(c.status) + '">' + tag + "</span>" +
        "</div>" +
        "<h3>" + esc(c.title) + "</h3>" +
        '<p class="summary">' + esc(c.summary) + "</p>" +
        '<p class="who"><span class="who-label">Who it affects</span> ' + esc(c.who) + "</p>" +
        '<div class="vals">' + vals + "</div>" +
        (c.note ? '<p class="note">' + esc(c.note) + "</p>" : "") +
        '<a class="source" href="' + esc(c.source.url) + '" target="_blank" rel="noopener noreferrer">Source: ' + esc(c.source.name) + " " + EXT +
          '<span class="sr-only"> (opens in a new tab)</span></a>' +
      "</article>"
    );
  }

  /* ---------- Filters ---------- */

  var state = { query: "", audiences: new Set(), group: "all" };
  var searchEl = $("search");
  var chipsEl = $("audience-chips");
  var stripEl = $("date-strip");
  var cardsEl = $("cards");
  var emptyEl = $("empty");
  var countEl = $("result-count");
  var clearEl = $("clear-filters");

  chipsEl.innerHTML = data.audiences.map(function (a) {
    return '<button type="button" class="chip" data-aud="' + esc(a.id) + '" aria-pressed="false">' + esc(a.label) + "</button>";
  }).join("");

  chipsEl.addEventListener("click", function (e) {
    var btn = e.target.closest("button.chip");
    if (!btn) return;
    var id = btn.dataset.aud;
    if (state.audiences.has(id)) {
      state.audiences.delete(id);
      btn.setAttribute("aria-pressed", "false");
    } else {
      state.audiences.add(id);
      btn.setAttribute("aria-pressed", "true");
    }
    apply();
  });

  stripEl.innerHTML = data.groups.map(function (g) {
    return '<button type="button" class="seg" data-group="' + esc(g.id) + '" aria-pressed="' + (g.id === "all") + '">' +
      esc(g.label) + '<span class="seg-count" data-count="' + esc(g.id) + '">0</span></button>';
  }).join("");

  stripEl.addEventListener("click", function (e) {
    var btn = e.target.closest("button.seg");
    if (!btn) return;
    state.group = btn.dataset.group;
    stripEl.querySelectorAll(".seg").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.group === state.group));
    });
    apply();
  });

  function onSearch() {
    state.query = searchEl.value.trim().toLowerCase();
    apply();
  }
  searchEl.addEventListener("input", onSearch);
  searchEl.addEventListener("search", onSearch);

  function escRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function testToken(c, token) {
    return new RegExp("(?:^|[^a-z0-9])" + escRe(token)).test(c._hay);
  }

  function testPhrase(c, phrase) {
    return new RegExp("(?:^|[^a-z0-9])" + escRe(phrase) + "(?=$|[^a-z0-9])").test(c._hay);
  }

  /* Single word: match the start of any word, so "child" finds "childcare".
   * Several words: prefer the exact phrase ("S Pass" finds only the S Pass card).
   * If no card has the exact phrase, require every word to match. */
  function filterQuery(list, q) {
    if (!q) return list;
    var tokens = q.split(/\s+/).filter(Boolean);
    if (tokens.length === 1) {
      return list.filter(function (c) { return testToken(c, tokens[0]); });
    }
    var phrase = tokens.join(" ");
    var exact = list.filter(function (c) { return testPhrase(c, phrase); });
    if (exact.length) return exact;
    return list.filter(function (c) {
      return tokens.every(function (t) { return testToken(c, t); });
    });
  }

  function matchesAudience(c) {
    if (!state.audiences.size) return true;
    for (var i = 0; i < c.affects.length; i++) {
      if (state.audiences.has(c.affects[i])) return true;
    }
    return false;
  }

  function apply() {
    var base = filterQuery(changes.filter(matchesAudience), state.query);

    data.groups.forEach(function (g) {
      var n = g.id === "all" ? base.length : base.filter(function (c) { return c.group === g.id; }).length;
      var el = stripEl.querySelector('[data-count="' + g.id + '"]');
      if (el) el.textContent = n;
    });

    var shown = state.group === "all" ? base : base.filter(function (c) { return c.group === state.group; });
    var active = state.query !== "" || state.audiences.size > 0 || state.group !== "all";

    cardsEl.innerHTML = shown.map(cardHTML).join("");
    cardsEl.hidden = shown.length === 0;
    emptyEl.hidden = shown.length !== 0;
    countEl.textContent = active
      ? "Showing " + shown.length + " of " + changes.length + " changes"
      : "Showing all " + changes.length + " changes";
    clearEl.hidden = !active;
  }

  function clearFilters() {
    state.query = "";
    state.audiences.clear();
    state.group = "all";
    searchEl.value = "";
    chipsEl.querySelectorAll(".chip").forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
    stripEl.querySelectorAll(".seg").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.group === "all"));
    });
    apply();
    searchEl.focus();
  }

  clearEl.addEventListener("click", clearFilters);
  $("empty-clear").addEventListener("click", clearFilters);

  /* ---------- Sources list ---------- */

  $("source-list").innerHTML = data.sources.map(function (s) {
    return '<li><span class="src-name">' + esc(s.name) + '</span><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.url.replace(/^https:\/\//, "")) + "</a></li>";
  }).join("");

  /* ---------- CPF calculator ---------- */

  /* Rates in % of monthly wage, for wages above $750.
   * y26 / y27 = [worker share, employer share].
   * Source: CPF Board, CPF Contribution Changes from 1 January 2027. */
  var CPF = {
    ceiling: 8000,
    floor: 750,
    bands: [
      { id: "le55", label: "55 and below", y26: [20, 17], y27: [20, 17] },
      { id: "55to60", label: "Above 55 to 60", y26: [18, 16], y27: [19, 16.5] },
      { id: "60to65", label: "Above 60 to 65", y26: [12.5, 12.5], y27: [13, 13] },
      { id: "65to70", label: "Above 65 to 70", y26: [7.5, 9], y27: [7.5, 9] },
      { id: "gt70", label: "Above 70", y26: [5, 7.5], y27: [5, 7.5] }
    ]
  };

  var ageEl = $("cpf-age");
  var wageEl = $("cpf-wage");
  var msgEl = $("cpf-msg");
  var sumEl = $("cpf-summary");
  var tbodyEl = $("cpf-table").querySelector("tbody");

  ageEl.innerHTML = CPF.bands.map(function (b) {
    return '<option value="' + b.id + '"' + (b.id === "55to60" ? " selected" : "") + ">" + esc(b.label) + "</option>";
  }).join("");

  function round2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }

  function fmtMoney(n) {
    return "$" + round2(Math.abs(n)).toLocaleString("en-SG", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  function fmtDiff(n) {
    var v = round2(n);
    if (v === 0) return "$0";
    return (v > 0 ? "+" : "\u2212") + fmtMoney(v);
  }

  function emptyRow(label) {
    return '<tr><td>' + label + "</td><td>—</td><td>—</td><td>—</td></tr>";
  }

  function calc() {
    var band = CPF.bands.filter(function (b) { return b.id === ageEl.value; })[0] || CPF.bands[1];
    var raw = parseFloat(wageEl.value);
    var hasWage = Number.isFinite(raw) && raw > 0;
    var msg = "";
    var warn = false;
    var show = false;
    var base = 0;

    if (!hasWage) {
      msg = "Enter a monthly wage to see the numbers.";
    } else if (raw <= CPF.floor) {
      msg = "CPF uses lower, phased-in rates for monthly wages of $750 or less. This calculator covers wages above $750.";
      warn = true;
    } else {
      base = Math.min(raw, CPF.ceiling);
      show = true;
      if (raw > CPF.ceiling) msg = "Calculated on $8,000, the monthly Ordinary Wage ceiling.";
    }

    var html;
    if (!show) {
      html = emptyRow("You (employee)") + emptyRow("Employer") + emptyRow("Total");
      sumEl.hidden = true;
    } else {
      var r26 = { emp: round2(base * band.y26[0] / 100), er: round2(base * band.y26[1] / 100) };
      var r27 = { emp: round2(base * band.y27[0] / 100), er: round2(base * band.y27[1] / 100) };
      r26.tot = round2(r26.emp + r26.er);
      r27.tot = round2(r27.emp + r27.er);

      var rows = [
        ["You (employee)", r26.emp, r27.emp, false],
        ["Employer", r26.er, r27.er, false],
        ["Total", r26.tot, r27.tot, true]
      ];

      html = rows.map(function (row) {
        var d = round2(row[2] - row[1]);
        var cls = d > 0 ? "up" : d < 0 ? "down" : "same";
        return "<tr" + (row[3] ? ' class="total"' : "") + "><td>" + row[0] + "</td><td>" + fmtMoney(row[1]) +
          "</td><td>" + fmtMoney(row[2]) + '</td><td class="' + cls + '">' + fmtDiff(d) + "</td></tr>";
      }).join("");

      var dEmp = round2(r27.emp - r26.emp);
      var dEr = round2(r27.er - r26.er);
      var dTot = round2(r27.tot - r26.tot);

      if (dTot === 0) {
        sumEl.textContent = "CPF rates do not change for this age band in 2027. The numbers stay the same.";
      } else {
        sumEl.textContent = "At " + fmtMoney(base) + " a month, the worker puts " + fmtMoney(dEmp) +
          (dEmp >= 0 ? " more" : " less") + " into CPF each month. The employer pays " + fmtMoney(dEr) +
          (dEr >= 0 ? " more" : " less") + ". Total CPF goes " + (dTot > 0 ? "up" : "down") + " by " +
          fmtMoney(dTot) + " a month.";
      }
      sumEl.hidden = false;
    }

    tbodyEl.innerHTML = html;
    msgEl.textContent = msg;
    msgEl.hidden = !msg;
    msgEl.classList.toggle("warn", warn);
  }

  ageEl.addEventListener("change", calc);
  wageEl.addEventListener("input", calc);

  /* ---------- Start ---------- */

  apply();
  calc();
})();
