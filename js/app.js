/**
 * Sanctorum Catalog — Application State, On This Day, Era Scrubber, Table, Network, Calendar & Inspector
 */
(function (global) {
  "use strict";

  var MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  var MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  var ERA_PRESETS = [
    { id: "all", label: "All Eras", range: [1, 21] },
    { id: "patristic", label: "Patristic 1–6c", range: [1, 6] },
    { id: "medieval", label: "Medieval 7–15c", range: [7, 15] },
    { id: "early-modern", label: "Early Modern 16–18c", range: [16, 18] },
    { id: "modern", label: "Modern 19–21c", range: [19, 21] }
  ];

  var DEFAULT_COL_RATIO = 0.665;
  var DEFAULT_ROW_RATIO = 0.48;
  var EXPANDED_ROW_RATIO = 0.65;

  var PALETTE_OPTIONS = {
    parchment: {
      id: "parchment",
      title: "Parchment (Light)",
      note: "Warm archival parchment & umber"
    },
    nocturne: {
      id: "nocturne",
      title: "Nocturne (Dark)",
      note: "Candlelit dark walnut & parchment ink"
    }
  };

  var data = global.SAINT_CATALOG_DATA;
  var SAINTS = data.saints;
  var SAINT_MAP = {};

  function getTodayTuple() {
    var now = new Date();
    return {
      month: now.getMonth() + 1,
      day: now.getDate(),
      isToday: true
    };
  }

  var state = {
    palette: "parchment",
    selectedSaintId: "thomas-aquinas",
    hoveredSaintId: null,
    focusedLocId: null,
    activeView: "workbench", // "workbench" | "calendar"
    stageMode: "map",        // "map" | "network"
    networkScope: "ego2",    // "ego1" | "ego2" | "all"
    stageExpanded: false,
    stageOpen: true,
    colRatio: DEFAULT_COL_RATIO,
    rowRatio: DEFAULT_ROW_RATIO,
    savedCompactRowRatio: DEFAULT_ROW_RATIO,
    filtersExpanded: false,
    filtersEnabled: true,
    searchQuery: "",
    statusFilter: "ALL",
    onlyDoctors: false,
    onlyMartyrs: false,
    orderFilter: "ALL",
    vocationFilter: "ALL",
    centuryRange: [1, 21],
    birthMin: "",
    birthMax: "",
    deathMin: "",
    deathMax: "",
    canonMin: "",
    canonMax: "",
    canonModeFilter: "ALL",
    patronageCategory: "ALL",
    patronageFilter: "",
    symbolFilter: "",
    countryFilter: "ALL",
    locTypeFilter: "ALL",
    feastMonthFilter: "ALL",
    feastRankFilter: "ALL",
    feastColorFilter: "ALL",
    sourceTierFilter: "ALL",
    sortColumn: "born",
    sortDir: "asc",
    mapPinMode: "context",   // "context" | "solo" | "network"
    mapPinStyle: "teardrop", // "teardrop" | "medallion" | "minimal" | "numbered"
    selectedMonth: getTodayTuple().month,
    calendarDisplayMode: "grid", // "grid" | "ledger"
    focusedCalendarDay: null,    // { month, day } | null
    otdDate: getTodayTuple()
  };

  var mapController = null;
  var networkController = null;
  var toastTimer = null;
  var mapInvalidateRaf = null;
  var networkRenderTimer = null;

  function syncMapViewportSize(immediate) {
    if (!mapController || state.activeView !== "workbench" || state.stageMode !== "map" || !state.stageOpen) {
      return;
    }
    if (immediate) {
      if (mapInvalidateRaf && typeof global.cancelAnimationFrame === "function") {
        global.cancelAnimationFrame(mapInvalidateRaf);
        mapInvalidateRaf = null;
      }
      mapController.invalidateSize(true);
      return;
    }
    if (!mapInvalidateRaf && typeof global.requestAnimationFrame === "function") {
      mapInvalidateRaf = global.requestAnimationFrame(function () {
        mapInvalidateRaf = null;
        if (mapController && state.activeView === "workbench" && state.stageMode === "map" && state.stageOpen) {
          mapController.invalidateSize(true);
        }
      });
    } else if (typeof global.requestAnimationFrame !== "function") {
      mapController.invalidateSize(true);
    }
  }

  function clampRatio(val, minVal, maxVal, fallback) {
    var num = typeof val === "number" ? val : parseFloat(val);
    if (!isFinite(num)) return fallback;
    return Math.max(minVal, Math.min(maxVal, num));
  }

  function applyColRatio(ratio, persist, immediateMapSync) {
    var clamped = clampRatio(ratio, 0.35, 0.78, DEFAULT_COL_RATIO);
    state.colRatio = clamped;
    var pct = clamped * 100;
    var shell = document.querySelector(".workbench-shell");
    if (shell) {
      shell.style.setProperty("--left-col-fr", pct.toFixed(2) + "fr");
      shell.style.setProperty("--right-col-fr", (100 - pct).toFixed(2) + "fr");
    }
    var colResizer = document.getElementById("col-resizer");
    if (colResizer) {
      colResizer.setAttribute("aria-valuenow", String(Math.round(pct)));
    }
    if (persist) {
      try {
        global.localStorage.setItem("sanctorum_col_ratio", clamped.toFixed(4));
      } catch (err) {
        /* Ignore storage restrictions */
      }
    }
    if (immediateMapSync !== undefined) {
      syncMapViewportSize(!!immediateMapSync);
    }
  }

  function applyRowRatio(ratio, persist, immediateMapSync) {
    var clamped = clampRatio(ratio, 0.28, 0.75, DEFAULT_ROW_RATIO);
    state.rowRatio = clamped;
    state.stageExpanded = clamped >= 0.57;
    if (!state.stageExpanded) {
      state.savedCompactRowRatio = clamped;
    }
    var pct = clamped * 100;
    var leftCol = document.getElementById("workbench-left");
    if (leftCol) {
      leftCol.style.setProperty("--stage-row-ratio", pct.toFixed(2));
      leftCol.style.setProperty("--table-row-ratio", (100 - pct).toFixed(2));
    }
    var rowResizer = document.getElementById("row-resizer");
    if (rowResizer) {
      rowResizer.setAttribute("aria-valuenow", String(Math.round(pct)));
    }
    var expandBtn = document.getElementById("stage-expand-btn");
    if (expandBtn) {
      expandBtn.textContent = state.stageExpanded ? "Compact" : "Expand";
    }
    if (persist) {
      try {
        global.localStorage.setItem("sanctorum_row_ratio", clamped.toFixed(4));
      } catch (err) {
        /* Ignore storage restrictions */
      }
    }
    if (immediateMapSync !== undefined) {
      syncMapViewportSize(!!immediateMapSync);
    }
  }

  function initSavedPaneRatios() {
    var savedCol = DEFAULT_COL_RATIO;
    var savedRow = DEFAULT_ROW_RATIO;
    try {
      var rawCol = global.localStorage.getItem("sanctorum_col_ratio");
      if (rawCol !== null) savedCol = parseFloat(rawCol);
      var rawRow = global.localStorage.getItem("sanctorum_row_ratio");
      if (rawRow !== null) savedRow = parseFloat(rawRow);
    } catch (err) {
      /* Ignore storage restrictions */
    }
    applyColRatio(savedCol, false);
    applyRowRatio(savedRow, false);
  }

  function esc(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    var el = document.getElementById("toast-banner");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2800);
  }

  function isDoctor(saint) {
    return saint.ecclesialTitles && saint.ecclesialTitles.some(function (t) {
      return t.toLowerCase().indexOf("doctor of the church") !== -1;
    });
  }

  function ordinalCentury(c) {
    var mod100 = c % 100;
    if (mod100 >= 11 && mod100 <= 13) return c + "th";
    if (c % 10 === 1) return c + "st";
    if (c % 10 === 2) return c + "nd";
    if (c % 10 === 3) return c + "rd";
    return c + "th";
  }

  function normalizeText(str) {
    if (str === null || str === undefined) return "";
    var s = String(str).toLowerCase();
    return typeof s.normalize === "function" ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s;
  }

  function buildSearchHaystack(saint) {
    var parts = [];
    function pushField(val) {
      if (val !== null && val !== undefined && val !== "") parts.push(val);
    }

    pushField(saint.id);
    pushField(saint.name);
    pushField(saint.birthName);
    pushField(saint.latinOrTraditionalTitle);
    pushField(saint.status);
    pushField(saint.eraLabel);
    if (saint.century) pushField(ordinalCentury(saint.century) + " century");
    pushField(saint.stateInLife);
    pushField(saint.isMartyr ? "martyr martyrdom" : "");
    pushField(saint.martyrdomNote);
    pushField(isDoctor(saint) ? "doctor of the church" : "");
    pushField(saint.doctorYear);
    pushField(saint.religiousOrder ? (saint.religiousOrder.code + " " + saint.religiousOrder.name) : "secular diocesan lay");
    (saint.ecclesialTitles || []).forEach(pushField);

    var d = saint.dates || {};
    if (d.birth) {
      pushField(d.birth.display);
      pushField(d.birth.sortYear);
      pushField(d.birth.precision);
    }
    if (d.death) {
      pushField(d.death.display);
      pushField(d.death.sortYear);
      pushField(d.death.monthDay);
      pushField(d.death.precision);
    }
    if (d.beatification) {
      pushField(d.beatification.display);
      pushField(d.beatification.year);
      pushField(d.beatification.byPope);
    }
    if (d.canonization) {
      pushField(d.canonization.display);
      pushField(d.canonization.year);
      pushField(d.canonization.byPope);
      pushField(d.canonization.mode);
    }

    (saint.feastDays || []).forEach(function (f) {
      pushField(f.displayDate);
      if (f.month && MONTH_NAMES[f.month - 1]) pushField(MONTH_NAMES[f.month - 1]);
      pushField(f.rank);
      pushField(f.color);
      pushField(f.calendar);
      pushField(f.note);
    });

    (saint.locations || []).forEach(function (l) {
      pushField(l.type);
      pushField(l.historicalPlace);
      pushField(l.modernPlace);
      pushField(l.place);
      pushField(l.modernCountry);
      pushField(l.locationPrecision);
      pushField(l.years);
      pushField(l.summary);
    });

    var pat = saint.patronages || {};
    (pat.places || []).forEach(pushField);
    (pat.professions || []).forEach(pushField);
    (pat.causes || []).forEach(pushField);
    (saint.symbols || []).forEach(pushField);

    (saint.associations || []).forEach(function (a) {
      pushField(a.targetName);
      pushField(a.relationType);
      pushField(a.note);
    });

    (saint.historicalFacts || []).forEach(function (f) { pushField(f.text); });
    (saint.traditionFacts || []).forEach(function (f) { pushField(f.text); });

    (saint.primaryTexts || []).forEach(function (p) {
      pushField(p.type);
      pushField(p.title);
      pushField(p.context);
      pushField(p.incipit);
    });

    (saint.sources || []).forEach(function (src) {
      pushField(src.id);
      pushField(src.title);
      pushField(src.authorOrBody);
      pushField(src.year);
      pushField(src.tier);
      pushField(src.whyUsed);
      (src.supports || []).forEach(pushField);
    });

    return normalizeText(parts.join(" "));
  }

  SAINTS.forEach(function (s) {
    SAINT_MAP[s.id] = s;
    s._searchHaystack = buildSearchHaystack(s);
  });

  function parseMonthDayFromDisplay(displayStr) {
    if (!displayStr) return null;
    var m = String(displayStr).match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})\b/);
    if (!m) return null;
    var monthIdx = MONTH_SHORT.indexOf(m[1]);
    if (monthIdx === -1) return null;
    return { month: monthIdx + 1, day: Number(m[2]) };
  }

  function buildDistinctFeastDays() {
    var seen = {};
    var days = [];
    SAINTS.forEach(function (saint) {
      saint.feastDays.forEach(function (f) {
        var key = (f.month < 10 ? "0" : "") + f.month + "-" + (f.day < 10 ? "0" : "") + f.day;
        if (!seen[key]) {
          seen[key] = true;
          days.push({ month: f.month, day: f.day, key: key });
        }
      });
    });
    days.sort(function (a, b) {
      return a.month !== b.month ? a.month - b.month : a.day - b.day;
    });
    return days;
  }

  var DISTINCT_FEAST_DAYS = buildDistinctFeastDays();

  function parseYearInput(raw) {
    if (raw === null || raw === undefined) return null;
    var trimmed = String(raw).trim();
    if (!trimmed || trimmed === "-") return null;
    var n = Number(trimmed);
    return Number.isFinite(n) ? n : null;
  }

  function resetAllFilters() {
    state.filtersEnabled = true;
    state.searchQuery = "";
    state.statusFilter = "ALL";
    state.onlyDoctors = false;
    state.onlyMartyrs = false;
    state.orderFilter = "ALL";
    state.vocationFilter = "ALL";
    state.centuryRange = [1, 21];
    state.birthMin = "";
    state.birthMax = "";
    state.deathMin = "";
    state.deathMax = "";
    state.canonMin = "";
    state.canonMax = "";
    state.canonModeFilter = "ALL";
    state.patronageCategory = "ALL";
    state.patronageFilter = "";
    state.symbolFilter = "";
    state.countryFilter = "ALL";
    state.locTypeFilter = "ALL";
    state.feastMonthFilter = "ALL";
    state.feastRankFilter = "ALL";
    state.feastColorFilter = "ALL";
    state.sourceTierFilter = "ALL";
  }

  function matchesVocationGroup(saint, voc) {
    if (!voc || voc === "ALL") return true;
    var st = (saint.stateInLife || "").toLowerCase();
    if (voc === "pope-apostle") return st.indexOf("apostle") !== -1 || st.indexOf("pope") !== -1;
    if (voc === "bishop") return st.indexOf("bishop") !== -1;
    if (voc === "priest-friar") return st.indexOf("priest") !== -1 || st.indexOf("friar") !== -1;
    if (voc === "deacon") return st.indexOf("deacon") !== -1;
    if (voc === "monastic-religious") {
      return st.indexOf("abbot") !== -1 || st.indexOf("abbess") !== -1 ||
             st.indexOf("nun") !== -1 || st.indexOf("religious sister") !== -1;
    }
    if (voc === "lay") return st.indexOf("lay") !== -1;
    return true;
  }

  function matchesFeastFilters(feast) {
    if (state.feastMonthFilter !== "ALL" && feast.month !== Number(state.feastMonthFilter)) {
      return false;
    }
    if (state.feastColorFilter !== "ALL" && feast.color !== state.feastColorFilter) {
      return false;
    }
    if (state.feastRankFilter !== "ALL") {
      if (state.feastRankFilter === "OPTIONAL") {
        if (feast.rank !== "Optional Memorial" && feast.calendar !== "Roman Martyrology / Proper") return false;
      } else if (feast.rank !== state.feastRankFilter) {
        return false;
      }
    }
    return true;
  }

  function matchesPatronageFilter(saint, rawQuery, category) {
    var q = (rawQuery || "").trim().toLowerCase();
    if (!q) return true;
    var p = saint.patronages || {};
    var pool = [];
    if (category === "ALL" || category === "places") pool = pool.concat(p.places || []);
    if (category === "ALL" || category === "professions") pool = pool.concat(p.professions || []);
    if (category === "ALL" || category === "causes") pool = pool.concat(p.causes || []);
    return pool.some(function (item) {
      return item.toLowerCase().indexOf(q) !== -1;
    });
  }

  function matchesSymbolFilter(saint, rawQuery) {
    var q = (rawQuery || "").trim().toLowerCase();
    if (!q) return true;
    return (saint.symbols || []).some(function (sym) {
      return sym.toLowerCase().indexOf(q) !== -1;
    });
  }

  function matchesSearch(saint, query) {
    var q = normalizeText(query).trim();
    if (!q) return true;
    var haystack = saint._searchHaystack || buildSearchHaystack(saint);
    var tokens = q.split(/\s+/);
    return tokens.every(function (tok) {
      return haystack.indexOf(tok) !== -1;
    });
  }

  function getFilteredSaints() {
    var q = state.searchQuery.trim();
    if (!state.filtersEnabled) {
      return SAINTS.filter(function (saint) {
        return matchesSearch(saint, q);
      });
    }

    var bMin = parseYearInput(state.birthMin);
    var bMax = parseYearInput(state.birthMax);
    var dMin = parseYearInput(state.deathMin);
    var dMax = parseYearInput(state.deathMax);
    var cMin = parseYearInput(state.canonMin);
    var cMax = parseYearInput(state.canonMax);
    var hasFeastFilter = state.feastMonthFilter !== "ALL" || state.feastRankFilter !== "ALL" || state.feastColorFilter !== "ALL";

    return SAINTS.filter(function (saint) {
      if (state.statusFilter !== "ALL" && saint.status !== state.statusFilter) return false;
      if (state.onlyDoctors && !isDoctor(saint)) return false;
      if (state.onlyMartyrs && !saint.isMartyr) return false;
      if (saint.century < state.centuryRange[0] || saint.century > state.centuryRange[1]) return false;

      if (state.orderFilter !== "ALL") {
        if (state.orderFilter === "NONE") {
          if (saint.religiousOrder) return false;
        } else if (!saint.religiousOrder || saint.religiousOrder.code !== state.orderFilter) {
          return false;
        }
      }

      if (!matchesVocationGroup(saint, state.vocationFilter)) return false;

      if (bMin !== null && saint.dates.birth.sortYear < bMin) return false;
      if (bMax !== null && saint.dates.birth.sortYear > bMax) return false;

      if (dMin !== null && saint.dates.death.sortYear < dMin) return false;
      if (dMax !== null && saint.dates.death.sortYear > dMax) return false;

      if (cMin !== null || cMax !== null) {
        var cy = saint.dates.canonization && saint.dates.canonization.year;
        if (typeof cy !== "number") return false;
        if (cMin !== null && cy < cMin) return false;
        if (cMax !== null && cy > cMax) return false;
      }

      if (state.canonModeFilter !== "ALL") {
        var cm = saint.dates.canonization && saint.dates.canonization.mode;
        if (cm !== state.canonModeFilter) return false;
      }

      if (!matchesPatronageFilter(saint, state.patronageFilter, state.patronageCategory)) return false;
      if (!matchesSymbolFilter(saint, state.symbolFilter)) return false;

      if (state.countryFilter !== "ALL" || state.locTypeFilter !== "ALL") {
        var locMatch = (saint.locations || []).some(function (loc) {
          if (state.countryFilter !== "ALL" && loc.modernCountry !== state.countryFilter) return false;
          if (state.locTypeFilter !== "ALL" && loc.type !== state.locTypeFilter) return false;
          return true;
        });
        if (!locMatch) return false;
      }

      if (hasFeastFilter) {
        var feastMatch = (saint.feastDays || []).some(matchesFeastFilters);
        if (!feastMatch) return false;
      }

      if (state.sourceTierFilter !== "ALL") {
        var srcMatch = (saint.sources || []).some(function (src) {
          return src.tier === state.sourceTierFilter;
        });
        if (!srcMatch) return false;
      }

      if (!matchesSearch(saint, q)) return false;
      return true;
    });
  }

  function getCanonizationSortVal(saint) {
    var c = saint.dates.canonization;
    if (!c) return 9999;
    if (c.mode === "Pre-Congregation") return 0;
    if (typeof c.year === "number") return c.year;
    if (saint.dates.beatification && typeof saint.dates.beatification.year === "number") {
      return 3000 + saint.dates.beatification.year;
    }
    return 9999;
  }

  function getSortedSaints(list) {
    var dir = state.sortDir === "asc" ? 1 : -1;
    return list.slice().sort(function (a, b) {
      var va, vb;
      switch (state.sortColumn) {
        case "name":
          return dir * a.name.localeCompare(b.name);
        case "status":
          return dir * a.status.localeCompare(b.status) || a.name.localeCompare(b.name);
        case "born":
          return dir * (a.dates.birth.sortYear - b.dates.birth.sortYear);
        case "died":
          return dir * (a.dates.death.sortYear - b.dates.death.sortYear);
        case "canonized":
          va = getCanonizationSortVal(a);
          vb = getCanonizationSortVal(b);
          return dir * (va - vb) || a.dates.death.sortYear - b.dates.death.sortYear;
        case "birthplace":
          va = getBirthLocationMeta(a);
          vb = getBirthLocationMeta(b);
          return dir * (va.city.localeCompare(vb.city) || va.country.localeCompare(vb.country)) || a.name.localeCompare(b.name);
        case "vocation":
          va = (getSaintRoleChips(a)[0] || { label: "" }).label;
          vb = (getSaintRoleChips(b)[0] || { label: "" }).label;
          return dir * va.localeCompare(vb) || a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
  }

  function getPrimaryFeast(saint) {
    return saint.feastDays[0];
  }

  function getStatusBadgeClass(status) {
    if (status === "Saint") return "badge-saint";
    if (status === "Blessed") return "badge-blessed";
    if (status === "Venerable") return "badge-venerable";
    return "badge-servant";
  }

  /* Option A feast chips: color strictly by feast rank rather than liturgical vestment color */
  function getFeastRankMeta(feast) {
    if (!feast) return { cls: "rank-obligatory", label: "Memorial" };
    if (feast.rank === "Solemnity") {
      return { cls: "rank-solemnity", label: "Solemnity" };
    }
    if (feast.rank === "Feast") {
      return { cls: "rank-feast", label: "Feast" };
    }
    if (feast.rank === "Obligatory Memorial") {
      return { cls: "rank-obligatory", label: "Obligatory Memorial" };
    }
    if (feast.calendar === "Roman Martyrology / Proper") {
      return { cls: "rank-blessed", label: "Blessed Proper" };
    }
    return { cls: "rank-optional", label: feast.rank || "Optional Memorial" };
  }

  var BIRTH_VENUE_RE = /^(Basilica|Igreja|Sanctuary|Convent|Martin Family|Family Home|Monasterio|Castello|Castillo|Casa-Torre|Piazza|Shrine|Church|Cathedral|Abbey|Parish)/i;

  function getBirthLocationMeta(saint) {
    var locs = saint.locations || [];
    var loc = locs.find(function (l) { return l.type === "birth"; }) || locs[0];
    if (!loc) return { city: "—", country: "", tooltip: "" };

    var parts = String(loc.modernPlace || loc.historicalPlace || loc.place || "")
      .split(",")
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
    var city = parts[0] || "";
    if (BIRTH_VENUE_RE.test(city) && parts.length > 1) {
      city = parts[1];
    }
    city = city
      .replace(/\s+Cemetery\s*&\s*Parish$/i, "")
      .replace(/\s*&\s*Santa Maria.*$/i, "")
      .replace(/\s*\(near [^)]+\)$/i, "")
      .replace(/\s+vor der Höhe$/i, "");

    var paren = city.match(/^([^(]+)\(([^)]+)\)$/);
    if (paren && /^(et-Tell|Gelemiş)/i.test(paren[1].trim())) {
      city = paren[2].trim();
    } else if (paren) {
      city = paren[1].trim();
    }

    var tooltip = "";
    if (loc.historicalPlace && loc.modernPlace && loc.historicalPlace !== loc.modernPlace) {
      tooltip = "Historical: " + loc.historicalPlace + " · Modern: " + loc.modernPlace;
    } else {
      tooltip = loc.modernPlace || loc.historicalPlace || loc.place || "";
    }

    return {
      city: city || loc.modernCountry || "—",
      country: loc.modernCountry || "",
      tooltip: tooltip
    };
  }

  function getSaintRoleChips(saint) {
    var chips = [];
    var seen = {};
    function push(label, cls) {
      if (!label || seen[label]) return;
      seen[label] = true;
      chips.push({ label: label, cls: cls });
    }

    var stateStr = String(saint.stateInLife || "");
    var stateLow = stateStr.toLowerCase();
    var titlesLow = (saint.ecclesialTitles || []).join(" | ").toLowerCase();

    if (stateLow.indexOf("apostle") !== -1) push("Apostle", "role-chip-vocation");
    if (stateLow.indexOf("pope") !== -1) push("Pope", "role-chip-vocation");
    if (stateLow.indexOf("bishop") !== -1) push("Bishop", "role-chip-vocation");
    if (stateLow.indexOf("priest") !== -1 && stateLow.indexOf("friar") !== -1) {
      push("Priest & Friar", "role-chip-vocation");
    } else if (stateLow.indexOf("priest") !== -1) {
      push("Priest", "role-chip-vocation");
    } else if (stateLow.indexOf("friar") !== -1) {
      push("Friar", "role-chip-vocation");
    }
    if (stateLow.indexOf("deacon") !== -1) push("Deacon", "role-chip-vocation");
    if (stateLow.indexOf("abbess") !== -1) push("Abbess", "role-chip-vocation");
    else if (stateLow.indexOf("abbot") !== -1) push("Abbot", "role-chip-vocation");
    if (stateLow.indexOf("carmelite nun") !== -1) push("Carmelite Nun", "role-chip-vocation");
    else if (stateLow.indexOf("nun") !== -1) push("Nun", "role-chip-vocation");
    else if (stateLow.indexOf("religious sister") !== -1) push("Religious Sister", "role-chip-vocation");
    if (stateLow.indexOf("lay tertiary") !== -1) push("Lay Tertiary", "role-chip-vocation");
    if (stateLow.indexOf("widow") !== -1 || stateLow.indexOf("married laywoman") !== -1) {
      push("Laywoman / Widow", "role-chip-vocation");
    }
    if (stateLow.indexOf("lay youth") !== -1) push("Lay Youth", "role-chip-vocation");
    if (!chips.length && stateStr) push(stateStr, "role-chip-vocation");

    if (saint.isMartyr) push("Martyr", "role-chip-martyr");
    if (titlesLow.indexOf("church father") !== -1) push("Church Father", "role-chip-father");
    if (isDoctor(saint)) push("Doctor", "role-chip-doctor");
    if (stateLow.indexOf("founder") !== -1 || titlesLow.indexOf("founder") !== -1) {
      push("Founder", "role-chip-founder");
    }
    if (stateLow.indexOf("reformer") !== -1 || titlesLow.indexOf("reformer") !== -1) {
      push("Reformer", "role-chip-founder");
    }
    if (stateLow.indexOf("missionary") !== -1) push("Missionary", "role-chip-founder");
    if (stateLow.indexOf("mystic") !== -1 || titlesLow.indexOf("mystical") !== -1) {
      push("Mystic", "role-chip-spirit");
    }
    if (titlesLow.indexOf("confessor") !== -1) push("Confessor", "role-chip-spirit");
    if (stateLow.indexOf("painter") !== -1 || titlesLow.indexOf("artist") !== -1) {
      push("Artist", "role-chip-spirit");
    }

    return chips;
  }

  var RELIGIOUS_ORDER_DIRECTORY = {
    "O.S.A.": { full: "Order of Saint Augustine", common: "Augustinians" },
    "O.S.B.": { full: "Order of Saint Benedict", common: "Benedictines" },
    "O.F.M.": { full: "Order of Friars Minor", common: "Franciscans" },
    "O.S.C.": { full: "Order of Saint Clare", common: "Poor Clares" },
    "O.P.": { full: "Order of Preachers", common: "Dominicans" },
    "S.J.": { full: "Society of Jesus", common: "Jesuits" },
    "O.C.D.": { full: "Order of Discalced Carmelites", common: "Carmelites" },
    "F.D.C.C.": { full: "Canossian Daughters of Charity", common: "Canossian Sisters" }
  };

  function getOrderHoverInfo(order) {
    if (!order) return null;
    var entry = RELIGIOUS_ORDER_DIRECTORY[order.code] || null;
    var full = entry ? entry.full : (order.name || order.code || "");
    var common = entry ? entry.common : "";
    var display = common ? full + " (" + common + ")" : full;
    return {
      code: order.code || "",
      full: full,
      common: common,
      display: display
    };
  }

  function renderOrderBadge(order) {
    var info = getOrderHoverInfo(order);
    if (!info) return "";
    return '<span class="mini-badge badge-order has-order-tooltip" data-order-code="' + esc(info.code) + '" data-order-full="' + esc(info.full) + '" data-order-common="' + esc(info.common) + '" aria-label="' + esc(info.code + " — " + info.display) + '">' + esc(info.code) + '</span>';
  }

  function getPinSymbolLabel(type) {
    if (type === "birth") return { glyph: "●", color: "var(--pin-birth)", label: "Birth" };
    if (type === "ministry") return { glyph: "◆", color: "var(--pin-ministry)", label: "Ministry" };
    if (type === "death") return { glyph: "✚", color: "var(--pin-death)", label: "Death" };
    return { glyph: "★", color: "var(--pin-relics)", label: "Major Relics" };
  }

  function setPalette(paletteId, announce) {
    var option = PALETTE_OPTIONS[paletteId] || PALETTE_OPTIONS.parchment;
    state.palette = option.id;
    document.documentElement.setAttribute("data-theme", option.id);

    Array.prototype.forEach.call(document.querySelectorAll("#palette-switcher [data-palette]"), function (btn) {
      var active = btn.getAttribute("data-palette") === option.id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      global.localStorage.setItem("sanctorum_palette", option.id);
    } catch (err) {
      // Ignore storage restrictions in private contexts
    }

    if (mapController && typeof mapController.refreshTheme === "function") {
      mapController.refreshTheme();
    }

    if (announce) {
      showToast("Theme: " + option.title + " — " + option.note);
    }
  }

  function initPalette() {
    var requested = null;
    try {
      var searchParams = new global.URLSearchParams(global.location.search || "");
      requested = searchParams.get("theme");
    } catch (err) {
      requested = null;
    }

    if (!requested && global.location.hash) {
      var m = global.location.hash.match(/theme=([a-z0-9-]+)/i);
      if (m) requested = m[1];
    }

    if (!requested) {
      try {
        requested = global.localStorage.getItem("sanctorum_palette");
      } catch (err2) {
        requested = null;
      }
    }

    if (requested === "light") requested = "parchment";
    else if (requested === "dark") requested = "nocturne";

    setPalette(requested && PALETTE_OPTIONS[requested] ? requested : "parchment", false);
  }

  function initFromHash() {
    var hash = global.location.hash || "";
    var match = hash.match(/saint=([a-z0-9-]+)/i);
    if (match && SAINT_MAP[match[1]]) {
      state.selectedSaintId = match[1];
    }
  }

  function syncStickyHeaderHeight() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var h = Math.ceil(header.getBoundingClientRect().height);
    if (h > 0) {
      document.documentElement.style.setProperty("--sticky-header-h", h + "px");
    }
  }

  function populatePatronageDatalist() {
    var listEl = document.getElementById("patronage-datalist");
    if (!listEl) return;
    var cat = state.patronageCategory || "ALL";
    var seen = {};
    SAINTS.forEach(function (s) {
      var p = s.patronages || {};
      var arr = [];
      if (cat === "ALL" || cat === "places") arr = arr.concat(p.places || []);
      if (cat === "ALL" || cat === "professions") arr = arr.concat(p.professions || []);
      if (cat === "ALL" || cat === "causes") arr = arr.concat(p.causes || []);
      arr.forEach(function (item) { seen[item] = true; });
    });
    listEl.innerHTML = Object.keys(seen).sort().map(function (item) {
      return '<option value="' + esc(item) + '"></option>';
    }).join("");
  }

  function selectSaint(saintId, opts) {
    opts = opts || {};
    var saint = SAINT_MAP[saintId];
    if (!saint) return;

    var prevSaintId = state.selectedSaintId;
    state.selectedSaintId = saint.id;
    state.hoveredSaintId = null;
    state.focusedLocId = opts.locId || null;

    if (global.history && global.history.replaceState) {
      global.history.replaceState(null, "", "#saint=" + saint.id);
    }

    if (opts.ensureVisible) {
      var filtered = getFilteredSaints();
      var visible = filtered.some(function (s) { return s.id === saint.id; });
      if (!visible) {
        resetAllFilters();
        populatePatronageDatalist();
        showToast("Filters cleared to display " + saint.name);
      }
    }

    /* Arrow-key fast path: swap row highlight classes in place and defer map fit without rebuilding the whole table DOM */
    if (opts.fastSelection && state.activeView === "workbench" && !opts.ensureVisible) {
      if (prevSaintId && prevSaintId !== saint.id) {
        var oldRow = document.querySelector('#saint-table-body tr[data-saint-id="' + prevSaintId + '"]');
        if (oldRow) oldRow.classList.remove("is-selected");
      }
      var newRow = document.querySelector('#saint-table-body tr[data-saint-id="' + saint.id + '"]');
      if (newRow) newRow.classList.add("is-selected");

      var curCent = String(Math.max(1, Math.min(21, saint.century || 1)));
      Array.prototype.forEach.call(document.querySelectorAll("#era-scrubber .century-bar-btn"), function (btn) {
        btn.classList.toggle("is-current-saint", btn.getAttribute("data-century") === curCent);
      });

      syncStageModeDOM(saint);
      renderInspector(saint);

      if (state.stageOpen && state.stageMode === "map" && mapController) {
        mapController.render({
          filteredSaints: getFilteredSaints(),
          selectedSaint: saint,
          hoveredSaintId: null,
          focusedLocId: state.focusedLocId,
          mapPinMode: state.mapPinMode
        }, false, { deferFit: true });
      }

      if (state.stageOpen && state.stageMode === "network" && networkController) {
        clearTimeout(networkRenderTimer);
        if (opts.isRepeat) {
          networkRenderTimer = setTimeout(function () {
            if (state.stageOpen && state.stageMode === "network" && networkController) {
              networkController.render({
                selectedSaint: SAINT_MAP[state.selectedSaintId],
                filteredSaints: getFilteredSaints(),
                scope: state.networkScope
              });
            }
          }, 90);
        } else {
          networkController.render({
            selectedSaint: saint,
            filteredSaints: getFilteredSaints(),
            scope: state.networkScope
          });
        }
      }

      if (opts.scrollInspectorTop) {
        var fastCard = document.getElementById("inspector-card");
        if (fastCard) fastCard.scrollTop = 0;
      }
      return;
    }

    renderAll();

    if (opts.scrollInspectorTop) {
      var card = document.getElementById("inspector-card");
      if (card) card.scrollTop = 0;
    }

    if (opts.focusLocId && mapController && state.stageMode === "map") {
      mapController.focusLocation(saint, opts.focusLocId);
    }
  }

  function getActiveFilterChips() {
    var chips = [];
    if (state.statusFilter !== "ALL") {
      chips.push({
        key: "status",
        label: "Status: " + state.statusFilter,
        clear: function () { state.statusFilter = "ALL"; }
      });
    }
    if (state.onlyDoctors) {
      chips.push({
        key: "doctors",
        label: "Doctor of the Church",
        clear: function () { state.onlyDoctors = false; }
      });
    }
    if (state.onlyMartyrs) {
      chips.push({
        key: "martyrs",
        label: "Martyr",
        clear: function () { state.onlyMartyrs = false; }
      });
    }
    if (state.centuryRange[0] !== 1 || state.centuryRange[1] !== 21) {
      var r0 = state.centuryRange[0];
      var r1 = state.centuryRange[1];
      var rangeTxt = r0 === r1 ? ordinalCentury(r0) + " c." : ordinalCentury(r0) + "–" + ordinalCentury(r1) + " c.";
      chips.push({
        key: "century",
        label: "Era: " + rangeTxt,
        clear: function () { state.centuryRange = [1, 21]; }
      });
    }
    if (state.birthMin !== "" || state.birthMax !== "") {
      chips.push({
        key: "birth",
        label: "Born: " + (state.birthMin || "…") + "–" + (state.birthMax || "…"),
        clear: function () { state.birthMin = ""; state.birthMax = ""; }
      });
    }
    if (state.deathMin !== "" || state.deathMax !== "") {
      chips.push({
        key: "death",
        label: "Died: " + (state.deathMin || "…") + "–" + (state.deathMax || "…"),
        clear: function () { state.deathMin = ""; state.deathMax = ""; }
      });
    }
    if (state.canonMin !== "" || state.canonMax !== "") {
      chips.push({
        key: "canon",
        label: "Canonized: " + (state.canonMin || "…") + "–" + (state.canonMax || "…"),
        clear: function () { state.canonMin = ""; state.canonMax = ""; }
      });
    }
    if (state.canonModeFilter !== "ALL") {
      chips.push({
        key: "canonMode",
        label: "Mode: " + state.canonModeFilter,
        clear: function () { state.canonModeFilter = "ALL"; }
      });
    }
    if (state.patronageFilter.trim() || state.patronageCategory !== "ALL") {
      var pCatLabel = state.patronageCategory === "ALL" ? "" : (" (" + state.patronageCategory + ")");
      chips.push({
        key: "patronage",
        label: "Patronage" + pCatLabel + (state.patronageFilter.trim() ? ": " + state.patronageFilter.trim() : ""),
        clear: function () {
          state.patronageFilter = "";
          state.patronageCategory = "ALL";
          populatePatronageDatalist();
        }
      });
    }
    if (state.symbolFilter.trim()) {
      chips.push({
        key: "symbol",
        label: "Symbol: " + state.symbolFilter.trim(),
        clear: function () { state.symbolFilter = ""; }
      });
    }
    if (state.orderFilter !== "ALL") {
      chips.push({
        key: "order",
        label: "Order: " + (state.orderFilter === "NONE" ? "Diocesan / Lay" : state.orderFilter),
        clear: function () { state.orderFilter = "ALL"; }
      });
    }
    if (state.vocationFilter !== "ALL") {
      var vocSelect = document.getElementById("vocation-select");
      var vocOpt = vocSelect && vocSelect.querySelector('option[value="' + state.vocationFilter + '"]');
      chips.push({
        key: "vocation",
        label: "Vocation: " + (vocOpt ? vocOpt.textContent : state.vocationFilter),
        clear: function () { state.vocationFilter = "ALL"; }
      });
    }
    if (state.countryFilter !== "ALL") {
      chips.push({
        key: "country",
        label: "Country: " + state.countryFilter,
        clear: function () { state.countryFilter = "ALL"; }
      });
    }
    if (state.locTypeFilter !== "ALL") {
      var locLabelMap = { birth: "Birthplace", ministry: "Ministry", death: "Death", relics: "Relics / Shrine" };
      chips.push({
        key: "locType",
        label: "Pin Stage: " + (locLabelMap[state.locTypeFilter] || state.locTypeFilter),
        clear: function () { state.locTypeFilter = "ALL"; }
      });
    }
    if (state.feastMonthFilter !== "ALL") {
      chips.push({
        key: "feastMonth",
        label: "Feast Month: " + (MONTH_NAMES[Number(state.feastMonthFilter) - 1] || state.feastMonthFilter),
        clear: function () { state.feastMonthFilter = "ALL"; }
      });
    }
    if (state.feastRankFilter !== "ALL") {
      var rankMap = {
        Solemnity: "Solemnity",
        Feast: "Feast",
        "Obligatory Memorial": "Obligatory Memorial",
        OPTIONAL: "Optional / Blessed"
      };
      chips.push({
        key: "feastRank",
        label: "Rank: " + (rankMap[state.feastRankFilter] || state.feastRankFilter),
        clear: function () { state.feastRankFilter = "ALL"; }
      });
    }
    if (state.feastColorFilter !== "ALL") {
      chips.push({
        key: "feastColor",
        label: "Color: " + state.feastColorFilter,
        clear: function () { state.feastColorFilter = "ALL"; }
      });
    }
    if (state.sourceTierFilter !== "ALL") {
      chips.push({
        key: "sourceTier",
        label: "Source: " + state.sourceTierFilter,
        clear: function () { state.sourceTierFilter = "ALL"; }
      });
    }
    return chips;
  }

  function renderInlineFilterPills(chips) {
    var container = document.getElementById("inline-filter-pills");
    if (!container) return;
    if (!chips.length) {
      container.innerHTML = '<span class="no-active-filters-hint">No active filters</span>';
      return;
    }
    var pausedCls = state.filtersEnabled ? "" : " is-paused";
    container.innerHTML = chips.map(function (c) {
      return '<button type="button" class="active-filter-chip' + pausedCls + '" data-clear-chip="' + esc(c.key) + '" title="' + (state.filtersEnabled ? "Remove filter" : "Paused filter — click to remove") + '">' +
               '<span>' + esc(c.label) + '</span>' +
               '<span class="chip-x" aria-hidden="true">&times;</span>' +
             '</button>';
    }).join("");
  }

  function setInputValueIfDifferent(id, val) {
    var el = document.getElementById(id);
    if (el && el.value !== val) el.value = val;
  }

  function syncFilterControlsDOM(filteredCount) {
    setInputValueIfDifferent("search-input", state.searchQuery);
    var searchClearBtn = document.getElementById("search-clear-btn");
    if (searchClearBtn) searchClearBtn.classList.toggle("is-hidden", !state.searchQuery);

    setInputValueIfDifferent("patronage-input", state.patronageFilter);
    var patClearBtn = document.getElementById("patronage-clear-btn");
    if (patClearBtn) patClearBtn.classList.toggle("is-hidden", !state.patronageFilter);

    setInputValueIfDifferent("symbol-input", state.symbolFilter);
    var symClearBtn = document.getElementById("symbol-clear-btn");
    if (symClearBtn) symClearBtn.classList.toggle("is-hidden", !state.symbolFilter);

    setInputValueIfDifferent("birth-min", state.birthMin);
    setInputValueIfDifferent("birth-max", state.birthMax);
    setInputValueIfDifferent("death-min", state.deathMin);
    setInputValueIfDifferent("death-max", state.deathMax);
    setInputValueIfDifferent("canon-min", state.canonMin);
    setInputValueIfDifferent("canon-max", state.canonMax);

    var selectSyncs = [
      ["patronage-cat-select", state.patronageCategory],
      ["canon-mode-select", state.canonModeFilter],
      ["order-select", state.orderFilter],
      ["vocation-select", state.vocationFilter],
      ["country-select", state.countryFilter],
      ["loc-type-select", state.locTypeFilter],
      ["feast-month-select", state.feastMonthFilter],
      ["feast-rank-select", state.feastRankFilter],
      ["feast-color-select", state.feastColorFilter],
      ["source-tier-select", state.sourceTierFilter]
    ];
    selectSyncs.forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      if (el) el.value = pair[1];
    });

    var docBtn = document.getElementById("toggle-doctors");
    if (docBtn) docBtn.classList.toggle("is-active-doctor", state.onlyDoctors);

    var marBtn = document.getElementById("toggle-martyrs");
    if (marBtn) marBtn.classList.toggle("is-active-martyr", state.onlyMartyrs);

    Array.prototype.forEach.call(document.querySelectorAll(".status-pill"), function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-status") === state.statusFilter);
    });

    var chips = getActiveFilterChips();
    renderInlineFilterPills(chips);

    var toggleEnabledBtn = document.getElementById("toggle-filters-enabled-btn");
    if (toggleEnabledBtn) {
      var hasChips = chips.length > 0;
      toggleEnabledBtn.disabled = !hasChips;
      if (!hasChips) {
        toggleEnabledBtn.textContent = "Filters: On";
        toggleEnabledBtn.setAttribute("aria-pressed", "true");
        toggleEnabledBtn.classList.remove("is-paused");
      } else {
        toggleEnabledBtn.textContent = state.filtersEnabled ? "Filters: On" : "Filters: Paused";
        toggleEnabledBtn.setAttribute("aria-pressed", state.filtersEnabled ? "true" : "false");
        toggleEnabledBtn.classList.toggle("is-paused", !state.filtersEnabled);
      }
    }

    var resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) {
      resetBtn.disabled = chips.length === 0 && !state.searchQuery.trim();
    }

    var drawerEl = document.getElementById("advanced-filter-drawer");
    if (drawerEl) drawerEl.classList.toggle("is-hidden", !state.filtersExpanded);

    var editBtn = document.getElementById("edit-filters-btn");
    if (editBtn) {
      editBtn.classList.toggle("is-open", state.filtersExpanded);
      editBtn.setAttribute("aria-expanded", state.filtersExpanded ? "true" : "false");
    }

    var advPill = document.getElementById("advanced-filter-count");
    if (advPill) {
      advPill.textContent = String(chips.length);
      advPill.classList.toggle("is-hidden", chips.length === 0);
    }

    var matchEl = document.getElementById("top-match-count");
    if (matchEl && typeof filteredCount === "number") {
      matchEl.textContent = filteredCount + " / " + SAINTS.length;
    }

    syncStickyHeaderHeight();
  }

  function populateDynamicFilterOptions() {
    var counts = { ALL: SAINTS.length, Saint: 0, Blessed: 0, Venerable: 0, "Servant of God": 0 };
    var orders = {};
    var countries = {};
    var symbols = {};

    SAINTS.forEach(function (s) {
      if (typeof counts[s.status] === "number") counts[s.status] += 1;
      if (s.religiousOrder) orders[s.religiousOrder.code] = s.religiousOrder.name;
      (s.locations || []).forEach(function (loc) {
        if (loc.modernCountry) countries[loc.modernCountry] = true;
      });
      (s.symbols || []).forEach(function (sym) {
        symbols[sym] = true;
      });
    });

    Array.prototype.forEach.call(document.querySelectorAll(".status-pill"), function (btn) {
      var st = btn.getAttribute("data-status");
      var span = btn.querySelector(".pill-count");
      if (span && typeof counts[st] === "number") {
        span.textContent = "(" + counts[st] + ")";
      }
    });

    var orderSelect = document.getElementById("order-select");
    if (orderSelect) {
      var html = '<option value="ALL">All Orders &amp; Secular</option>' +
                 '<option value="NONE">Diocesan / Lay (No Order)</option>';
      Object.keys(orders).sort().forEach(function (code) {
        html += '<option value="' + esc(code) + '">' + esc(code) + ' — ' + esc(orders[code]) + '</option>';
      });
      orderSelect.innerHTML = html;
    }

    var countrySelect = document.getElementById("country-select");
    if (countrySelect) {
      var cHtml = '<option value="ALL">All Countries</option>';
      Object.keys(countries).sort().forEach(function (country) {
        cHtml += '<option value="' + esc(country) + '">' + esc(country) + '</option>';
      });
      countrySelect.innerHTML = cHtml;
    }

    var symDatalist = document.getElementById("symbol-datalist");
    if (symDatalist) {
      symDatalist.innerHTML = Object.keys(symbols).sort().map(function (sym) {
        return '<option value="' + esc(sym) + '"></option>';
      }).join("");
    }

    populatePatronageDatalist();
  }

  function renderOnThisDayBanner() {
    var container = document.getElementById("on-this-day-banner");
    if (!container) return;

    var m = state.otdDate.month;
    var d = state.otdDate.day;
    var today = getTodayTuple();
    var isRealToday = m === today.month && d === today.day;
    var dateLabel = MONTH_SHORT[m - 1] + " " + d;

    // 1. Exact feast matches on (m, d)
    var exactFeasts = [];
    SAINTS.forEach(function (saint) {
      saint.feastDays.forEach(function (feast) {
        if (feast.month === m && feast.day === d) {
          exactFeasts.push({ saint: saint, feast: feast });
        }
      });
    });

    // 2. Historical milestone anniversaries on (m, d)
    var anniversaries = [];
    SAINTS.forEach(function (saint) {
      var checks = [
        { label: "Born", data: saint.dates.birth },
        { label: "Died", data: saint.dates.death },
        { label: "Beatified", data: saint.dates.beatification },
        { label: "Canonized", data: saint.dates.canonization }
      ];
      checks.forEach(function (item) {
        if (!item.data || !item.data.display) return;
        var parsed = parseMonthDayFromDisplay(item.data.display);
        if (parsed && parsed.month === m && parsed.day === d) {
          anniversaries.push({
            saint: saint,
            kind: item.label,
            display: item.data.display
          });
        }
      });
    });

    // 3. Upcoming feasts fallback if exactFeasts is empty
    var upcoming = [];
    if (!exactFeasts.length) {
      var curScore = m * 100 + d;
      var allTimed = [];
      SAINTS.forEach(function (saint) {
        saint.feastDays.forEach(function (feast) {
          var score = feast.month * 100 + feast.day;
          var dist = score > curScore ? score - curScore : (score + 1300) - curScore;
          allTimed.push({ saint: saint, feast: feast, dist: dist });
        });
      });
      allTimed.sort(function (a, b) {
        return a.dist !== b.dist ? a.dist - b.dist : a.saint.name.localeCompare(b.saint.name);
      });
      // Take up to 4 entries spanning the next 3 distinct feast dates
      var distinctSeen = {};
      for (var i = 0; i < allTimed.length; i++) {
        var entry = allTimed[i];
        var dk = entry.feast.month + "-" + entry.feast.day;
        if (!distinctSeen[dk] && Object.keys(distinctSeen).length >= 3) break;
        distinctSeen[dk] = true;
        upcoming.push(entry);
      }
    }

    var contentHtml = "";
    if (exactFeasts.length) {
      contentHtml +=
        '<span class="otd-section-label">Feast Today:</span>' +
        exactFeasts.map(function (item) {
          var sel = item.saint.id === state.selectedSaintId ? "is-selected" : "";
          return '<button type="button" class="otd-pill color-' + esc(item.feast.color) + ' ' + sel + '" data-otd-saint="' + esc(item.saint.id) + '">' +
                   '<span class="feast-color-dot dot-' + esc(item.feast.color) + '"></span>' +
                   '<strong>' + esc(item.saint.name) + '</strong>' +
                   '<span class="otd-pill-meta">' + esc(item.feast.rank) + '</span>' +
                 '</button>';
        }).join("");
    } else {
      contentHtml +=
        '<span class="otd-empty-note">No catalog feast on ' + esc(dateLabel) + ' &mdash;</span>' +
        '<span class="otd-section-label">Upcoming Feasts:</span>' +
        upcoming.map(function (item) {
          var sel = item.saint.id === state.selectedSaintId ? "is-selected" : "";
          return '<button type="button" class="otd-pill color-' + esc(item.feast.color) + ' ' + sel + '" data-otd-saint="' + esc(item.saint.id) + '">' +
                   '<span class="otd-pill-date">' + esc(item.feast.displayDate) + '</span>' +
                   '<strong>' + esc(item.saint.name) + '</strong>' +
                   '<span class="otd-pill-meta">' + esc(item.feast.rank) + '</span>' +
                 '</button>';
        }).join("");
    }

    if (anniversaries.length) {
      contentHtml +=
        '<span class="otd-divider" aria-hidden="true">|</span>' +
        '<span class="otd-section-label">Anniversaries:</span>' +
        anniversaries.map(function (ann) {
          return '<button type="button" class="otd-pill is-anniversary" data-otd-saint="' + esc(ann.saint.id) + '">' +
                   '<strong>' + esc(ann.saint.name) + '</strong>' +
                   '<span class="otd-pill-meta">' + esc(ann.kind) + ' (' + esc(ann.display) + ')</span>' +
                 '</button>';
        }).join("");
    }

    container.innerHTML =
      '<div class="otd-left">' +
        '<span class="otd-date-badge">' +
          '<span class="otd-kicker">' + (isRealToday ? "On This Day" : "Calendar Preview") + '</span>' +
          '<strong>' + esc(dateLabel) + '</strong>' +
        '</span>' +
        '<div class="otd-items">' + contentHtml + '</div>' +
      '</div>' +
      '<div class="otd-nav">' +
        '<button type="button" class="otd-step-btn" data-otd-step="prev" title="Previous feast day in catalog">&#9664; Prev Feast</button>' +
        '<button type="button" class="otd-step-btn ' + (isRealToday ? "is-disabled" : "") + '" data-otd-step="today" title="Reset to today">Today</button>' +
        '<button type="button" class="otd-step-btn" data-otd-step="next" title="Next feast day in catalog">Next Feast &#9654;</button>' +
      '</div>';
  }

  function renderEraScrubber(selectedSaint) {
    var container = document.getElementById("era-scrubber");
    if (!container) return;

    var counts = {};
    var maxCount = 1;
    for (var c = 1; c <= 21; c++) counts[c] = 0;
    SAINTS.forEach(function (s) {
      var cent = Math.max(1, Math.min(21, s.century || 1));
      counts[cent] += 1;
      if (counts[cent] > maxCount) maxCount = counts[cent];
    });

    var r0 = state.centuryRange[0];
    var r1 = state.centuryRange[1];
    var rangeText = (r0 === 1 && r1 === 21)
      ? "All Centuries (1st–21st c.)"
      : (r0 === r1 ? ordinalCentury(r0) + " Century" : ordinalCentury(r0) + "–" + ordinalCentury(r1) + " c.");

    var presetsHtml = ERA_PRESETS.map(function (p) {
      var active = r0 === p.range[0] && r1 === p.range[1];
      return '<button type="button" class="era-preset-btn ' + (active ? "is-active" : "") + '" ' +
             'data-era-min="' + p.range[0] + '" data-era-max="' + p.range[1] + '">' +
               esc(p.label) +
             '</button>';
    }).join("");

    var barsHtml = "";
    for (var cent = 1; cent <= 21; cent++) {
      var cnt = counts[cent];
      var inRange = cent >= r0 && cent <= r1;
      var hasSel = selectedSaint && selectedSaint.century === cent;
      var heightPct = cnt === 0 ? 12 : Math.round(24 + (cnt / maxCount) * 76);
      var showLabel = cent === 1 || cent === 4 || cent === 8 || cent === 12 || cent === 16 || cent === 20;
      barsHtml +=
        '<button type="button" class="century-bar-btn ' +
        (inRange ? "is-in-range" : "is-out-range") +
        (cnt === 0 ? " is-zero" : "") +
        (hasSel ? " is-current-saint" : "") + '" ' +
        'data-century="' + cent + '" title="' + ordinalCentury(cent) + ' century: ' + cnt + ' entries (Click to filter, Shift+Click for range)">' +
          '<span class="century-bar-track">' +
            '<span class="century-bar-fill" style="height:' + heightPct + '%;"></span>' +
          '</span>' +
          '<span class="century-bar-tick">' + (showLabel ? cent + "c" : "·") + '</span>' +
        '</button>';
    }

    container.innerHTML =
      '<div class="era-top-row">' +
        '<div class="era-presets">' + presetsHtml + '</div>' +
        '<span class="era-range-label">' + esc(rangeText) + '</span>' +
      '</div>' +
      '<div class="century-bars" role="group" aria-label="Filter by century">' + barsHtml + '</div>';
  }

  function renderTable(sortedSaints) {
    var tbody = document.getElementById("saint-table-body");
    var countEl = document.getElementById("table-count-note");
    if (countEl) {
      countEl.textContent = "Showing " + sortedSaints.length + " of " + SAINTS.length + " entries";
    }

    Array.prototype.forEach.call(document.querySelectorAll(".sort-btn"), function (btn) {
      var col = btn.getAttribute("data-sort");
      var arrow = btn.querySelector(".sort-arrow");
      var active = col === state.sortColumn;
      btn.classList.toggle("is-sorted", active);
      if (arrow) {
        arrow.textContent = active ? (state.sortDir === "asc" ? "▲" : "▼") : "⇅";
      }
    });

    if (!sortedSaints.length) {
      tbody.innerHTML =
        '<tr><td colspan="7">' +
          '<div class="empty-table-state">' +
            '<strong>No saints or blesseds match your current filters.</strong><br>' +
            '<span style="font-size:12px;">Adjust the search, dates, patronages, or facets in the top filter bar.</span>' +
          '</div>' +
        '</td></tr>';
      return;
    }

    tbody.innerHTML = sortedSaints.map(function (saint) {
      var isSel = saint.id === state.selectedSaintId;
      var feast = getPrimaryFeast(saint);
      var rankMeta = getFeastRankMeta(feast);
      var birthMeta = getBirthLocationMeta(saint);
      var roleChipsHtml = getSaintRoleChips(saint).map(function (chip) {
        return '<span class="role-chip ' + chip.cls + '">' + esc(chip.label) + '</span>';
      }).join("");
      var badges = '<span class="mini-badge ' + getStatusBadgeClass(saint.status) + '">' + esc(saint.status) + '</span>';
      if (saint.religiousOrder) {
        badges += renderOrderBadge(saint.religiousOrder);
      }

      var canonShort = saint.dates.canonization.mode === "Pre-Congregation"
        ? "Pre-Congr."
        : (saint.dates.canonization.mode === "Equipollent"
            ? saint.dates.canonization.year + " (Equip.)"
            : (saint.dates.canonization.year
                ? String(saint.dates.canonization.year)
                : (saint.dates.beatification ? "Bl. " + saint.dates.beatification.year : "—")));

      var bornShort = saint.dates.birth.sortYear < 0
        ? "1st c. BC"
        : (saint.dates.birth.precision === "circa" ? "c. " + saint.dates.birth.sortYear : String(saint.dates.birth.sortYear));
      var diedShort = saint.dates.death.precision === "circa"
        ? "c. " + saint.dates.death.sortYear
        : String(saint.dates.death.sortYear);

      return '<tr data-saint-id="' + esc(saint.id) + '" class="' + (isSel ? "is-selected" : "") + '" tabindex="0">' +
               '<td>' +
                 '<div class="cell-name-main">' + esc(saint.name) + '</div>' +
                 '<div class="cell-name-sub">' + badges + '</div>' +
               '</td>' +
               '<td class="cell-feast">' +
                 '<span class="table-feast-chip ' + rankMeta.cls + '" title="' + esc(feast.displayDate + " — " + rankMeta.label + " (" + feast.calendar + ")") + '">' +
                   '<span class="table-feast-date">' + esc(feast.displayDate) + '</span>' +
                   '<span class="table-feast-rank">' + esc(rankMeta.label) + '</span>' +
                 '</span>' +
               '</td>' +
               '<td class="cell-mono">' + esc(bornShort) + '</td>' +
               '<td class="cell-mono">' + esc(diedShort) + '</td>' +
               '<td class="cell-mono">' + esc(canonShort) + '</td>' +
               '<td class="cell-birthplace" title="' + esc(birthMeta.tooltip) + '">' +
                 '<div class="birth-city">' + esc(birthMeta.city) + '</div>' +
                 (birthMeta.country ? '<div class="birth-country">' + esc(birthMeta.country) + '</div>' : '') +
               '</td>' +
               '<td class="cell-roles">' +
                 '<div class="role-chip-list">' + roleChipsHtml + '</div>' +
               '</td>' +
             '</tr>';
    }).join("");
  }

  function formatFactWithCitations(fact) {
    var refsHtml = (fact.sourceRefs || []).map(function (refId) {
      return '<button type="button" class="cite-btn" data-source-id="' + esc(refId) + '" title="Jump to source ' + esc(refId) + '">[' + esc(refId) + ']</button>';
    }).join("");
    return '<li>' + esc(fact.text) + refsHtml + '</li>';
  }

  function renderSourceCard(src) {
    var tierClass = "tier-scholarly";
    if (src.tier === "Magisterial") tierClass = "tier-magisterial";
    else if (src.tier === "Liturgical Official") tierClass = "tier-official";
    else if (src.tier === "Patristic / Primary") tierClass = "tier-primary";

    var titleHtml = src.url
      ? '<a href="' + esc(src.url) + '" target="_blank" rel="noopener noreferrer">' + esc(src.title) + ' &#8599;</a>'
      : esc(src.title);

    var supportsHtml = (src.supports || []).map(function (sup) {
      return '<span class="support-chip">' + esc(sup) + '</span>';
    }).join("");

    return '<div class="source-card" id="source-card-' + esc(src.id) + '">' +
             '<div class="source-card-top">' +
               '<div>' +
                 '<div><span class="source-id-tag">' + esc(src.id) + '</span><span class="source-title">' + titleHtml + '</span></div>' +
                 '<div class="source-author">' + esc(src.authorOrBody) + ' &bull; ' + esc(src.year) + '</div>' +
               '</div>' +
               '<span class="source-tier-pill ' + tierClass + '">' + esc(src.tier) + '</span>' +
             '</div>' +
             '<div class="source-why"><strong>Why used:</strong> ' + esc(src.whyUsed) + '</div>' +
             (supportsHtml ? '<div class="source-supports">' + supportsHtml + '</div>' : '') +
           '</div>';
  }

  function renderPrimaryTextCard(item) {
    var isOor = item.type === "Office of Readings";
    var badgeClass = isOor ? "badge-doctor" : "badge-blessed";
    return '<div class="primary-text-card">' +
             '<div class="primary-text-top">' +
               '<a class="primary-text-title" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">' +
                 esc(item.title) + ' &#8599;' +
               '</a>' +
               '<span class="mini-badge ' + badgeClass + '">' + esc(item.type) + '</span>' +
             '</div>' +
             '<div class="primary-text-context">' + esc(item.context) + '</div>' +
             '<blockquote class="primary-text-incipit">&ldquo;' + esc(item.incipit) + '&rdquo;</blockquote>' +
           '</div>';
  }

  function renderInspector(saint) {
    var container = document.getElementById("inspector-card");
    if (!saint) {
      container.innerHTML = '<div style="padding:24px;color:var(--ink-secondary);">Select an entry to inspect its structured data.</div>';
      return;
    }

    var badges = '<span class="mini-badge ' + getStatusBadgeClass(saint.status) + '">' + esc(saint.status) + '</span>' +
                 '<span class="mini-badge badge-order">' + esc(saint.eraLabel) + '</span>';
    if (saint.religiousOrder) {
      badges += renderOrderBadge(saint.religiousOrder);
    }
    if (saint.isMartyr) {
      badges += '<span class="mini-badge badge-martyr">Martyr</span>';
    }
    (saint.ecclesialTitles || []).forEach(function (title) {
      var lower = String(title || "").toLowerCase();
      /* Skip duplicate Martyr/status badges already rendered from boolean/status fields (e.g. Bl. Miguel Pro) */
      if ((saint.isMartyr && lower === "martyr") || lower === String(saint.status || "").toLowerCase()) {
        return;
      }
      var cls = lower.indexOf("doctor") !== -1 ? "badge-doctor" : "badge-order";
      var label = title + (title === "Doctor of the Church" && saint.doctorYear ? " (" + saint.doctorYear + ")" : "");
      badges += '<span class="mini-badge ' + cls + '">' + esc(label) + '</span>';
    });

    var subtitleParts = [];
    if (saint.birthName) subtitleParts.push("Born <strong>" + esc(saint.birthName) + "</strong>");
    if (saint.latinOrTraditionalTitle) subtitleParts.push("<em>" + esc(saint.latinOrTraditionalTitle) + "</em>");
    subtitleParts.push(esc(saint.stateInLife));

    var martyrBanner = saint.isMartyr && saint.martyrdomNote
      ? '<div class="inspector-martyr-banner"><strong>Martyrdom:</strong> ' + esc(saint.martyrdomNote) + '</div>'
      : "";

    var beatHtml = saint.dates.beatification
      ? '<div class="chrono-value">' + esc(saint.dates.beatification.display) + '</div>' +
        '<div class="chrono-meta">' + esc(saint.dates.beatification.byPope || "") + '</div>'
      : '<div class="chrono-value" style="color:var(--ink-muted);">N/A</div>' +
        '<div class="chrono-meta">' + (saint.dates.canonization.mode === "Pre-Congregation" ? "Pre-formal process" : "Direct / historical") + '</div>';

    var canonMeta = saint.dates.canonization.mode + (saint.dates.canonization.byPope ? " &bull; " + saint.dates.canonization.byPope : "");

    var histItems = (saint.historicalFacts || []).map(formatFactWithCitations).join("");
    var tradItems = (saint.traditionFacts || []).map(formatFactWithCitations).join("");

    var feastsHtml = saint.feastDays.map(function (f) {
      return '<button type="button" class="feast-item color-' + esc(f.color) + '" data-feast-month="' + esc(f.month) + '" data-feast-day="' + esc(f.day) + '" title="View ' + esc(f.displayDate) + ' in Liturgical Calendar">' +
               '<div class="feast-item-top">' +
                 '<span class="feast-date-strong">' + esc(f.displayDate) + '</span>' +
                 '<div class="feast-meta-pills">' +
                   '<span class="mini-badge badge-order">' + esc(f.calendar) + '</span>' +
                   '<span class="mini-badge ' + (f.color === "Red" ? "badge-martyr" : "badge-doctor") + '">' + esc(f.rank) + ' &bull; ' + esc(f.color) + '</span>' +
                 '</div>' +
               '</div>' +
               (f.note ? '<div class="feast-note">' + esc(f.note) + '</div>' : '') +
             '</button>';
    }).join("");

    var primaryTextsHtml = (saint.primaryTexts || []).map(renderPrimaryTextCard).join("");

    var locsHtml = saint.locations.map(function (loc) {
      var meta = getPinSymbolLabel(loc.type);
      var isFocused = state.focusedLocId === loc.id;
      var prec = loc.locationPrecision || "city";
      var precLabel = prec === "shrine" ? "Shrine" : (prec === "region" ? "Region" : "City");
      var histName = loc.historicalPlace || loc.place;
      var modName = loc.modernPlace || loc.modernCountry;
      return '<button type="button" class="location-card-btn ' + (isFocused ? "is-focused" : "") + '" data-loc-id="' + esc(loc.id) + '">' +
               '<div class="loc-row-top">' +
                 '<span class="loc-place">' +
                   '<span style="color:' + meta.color + ';font-size:13px;">' + meta.glyph + '</span>' +
                   '<span class="loc-hist-name">' + esc(histName) + '</span>' +
                 '</span>' +
                 '<span class="loc-meta-right">' +
                   '<span class="loc-years">' + esc(meta.label) + ' &bull; ' + esc(loc.years) + '</span>' +
                   '<span class="loc-precision-pill">' + esc(precLabel) + '</span>' +
                 '</span>' +
               '</div>' +
               '<div class="loc-modern-line">' +
                 '<span class="loc-modern-tag">Modern</span>' +
                 '<span>' + esc(modName) + '</span>' +
               '</div>' +
               '<div class="loc-summary">' + esc(loc.summary) + '</div>' +
             '</button>';
    }).join("");

    function tagRow(label, items, isSymbol) {
      if (!items || !items.length) return "";
      var attrName = isSymbol ? "data-filter-symbol" : "data-filter-patronage";
      var hintAction = isSymbol ? "Filter by iconographic symbol" : "Filter by patronage";
      return '<div class="tag-subsection">' +
               '<div class="tag-label">' + esc(label) + '</div>' +
               '<div class="tag-cloud">' +
                 items.map(function (item) {
                   return '<button type="button" class="tag-chip ' + (isSymbol ? "is-symbol" : "") + '" ' + attrName + '="' + esc(item) + '" title="' + hintAction + ': &quot;' + esc(item) + '&quot;">' + esc(item) + '</button>';
                 }).join("") +
               '</div>' +
             '</div>';
    }

    var assocHtml = (saint.associations || []).map(function (assoc) {
      var target = SAINT_MAP[assoc.targetId];
      var statusHint = target ? target.status : "";
      return '<button type="button" class="assoc-card-btn" data-target-saint="' + esc(assoc.targetId) + '">' +
               '<div class="assoc-top">' +
                 '<span class="assoc-name">' + esc(assoc.targetName) + '</span>' +
                 '<span class="assoc-rel">' + esc(assoc.relationType) + (statusHint === "Blessed" ? " &bull; Bl." : "") + '</span>' +
               '</div>' +
               '<div class="assoc-note">' + esc(assoc.note) + '</div>' +
             '</button>';
    }).join("");

    var magSources = saint.sources.filter(function (s) { return s.isMagisterial; });
    var otherSources = saint.sources.filter(function (s) { return !s.isMagisterial; });

    container.innerHTML =
      '<div class="inspector-hero">' +
        '<div class="inspector-badges-row">' + badges + '</div>' +
        '<h2 class="inspector-title">' + esc(saint.name) + '</h2>' +
        '<p class="inspector-subtitle">' + subtitleParts.join(" &bull; ") + '</p>' +
        martyrBanner +
      '</div>' +
      '<div class="inspector-body">' +
        '<section>' +
          '<h3 class="section-heading"><span>Chronology &amp; Canonization</span><span>' + esc(saint.religiousOrder ? saint.religiousOrder.name : "Secular / Diocesan / Lay") + '</span></h3>' +
          '<div class="chronology-grid">' +
            '<div class="chrono-cell">' +
              '<div class="chrono-label"><span>Born</span><span>' + esc(saint.dates.birth.precision) + '</span></div>' +
              '<div class="chrono-value">' + esc(saint.dates.birth.display) + '</div>' +
            '</div>' +
            '<div class="chrono-cell">' +
              '<div class="chrono-label"><span>Died (Dies Natalis)</span><span>' + esc(saint.dates.death.precision) + '</span></div>' +
              '<div class="chrono-value">' + esc(saint.dates.death.display) + '</div>' +
            '</div>' +
            '<div class="chrono-cell">' +
              '<div class="chrono-label"><span>Beatification</span></div>' +
              beatHtml +
            '</div>' +
            '<div class="chrono-cell">' +
              '<div class="chrono-label"><span>Canonization</span></div>' +
              '<div class="chrono-value">' + esc(saint.dates.canonization.display) + '</div>' +
              '<div class="chrono-meta">' + canonMeta + '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section>' +
          '<h3 class="section-heading"><span>Concise Evidence Summary</span><span>No Long Biographies</span></h3>' +
          '<div class="facts-split">' +
            '<div class="fact-callout is-historical">' +
              '<div class="fact-callout-header">' +
                '<span class="fact-callout-title">Historical Record</span>' +
                '<span class="fact-callout-tag">Documented / Archival</span>' +
              '</div>' +
              '<ul class="fact-list">' + histItems + '</ul>' +
            '</div>' +
            '<div class="fact-callout is-tradition">' +
              '<div class="fact-callout-header">' +
                '<span class="fact-callout-title">Sacred Tradition &amp; Devotion</span>' +
                '<span class="fact-callout-tag">Hagiography / Piety</span>' +
              '</div>' +
              '<ul class="fact-list">' + tradItems + '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section>' +
          '<h3 class="section-heading"><span>Modern Roman Feast Days</span><span>' + saint.feastDays.length + ' observance' + (saint.feastDays.length === 1 ? '' : 's') + ' &middot; Click to open in calendar</span></h3>' +
          '<div class="feast-list">' + feastsHtml + '</div>' +
        '</section>' +

        '<section>' +
          '<h3 class="section-heading"><span>Primary Texts &amp; Office of Readings</span><span>Direct Writings &amp; Liturgy</span></h3>' +
          '<div class="primary-text-list">' + primaryTextsHtml + '</div>' +
        '</section>' +

        '<section>' +
          '<h3 class="section-heading"><span>Geographic Footprint</span><span>Click pin to focus map</span></h3>' +
          '<div class="location-list">' + locsHtml + '</div>' +
        '</section>' +

        '<section>' +
          '<h3 class="section-heading"><span>Patronages &amp; Iconography</span><span>Click tag to filter</span></h3>' +
          tagRow("Places", saint.patronages.places, false) +
          tagRow("Professions & States", saint.patronages.professions, false) +
          tagRow("Causes & Petitions", saint.patronages.causes, false) +
          tagRow("Iconographic Symbols", saint.symbols, true) +
        '</section>' +

        '<section>' +
          '<h3 class="section-heading"><span>Associated Saints &amp; Blesseds</span><span>' + (saint.associations || []).length + ' linked</span></h3>' +
          '<div class="assoc-list">' + (assocHtml || '<div style="font-size:12px;color:var(--ink-muted);">No linked entries yet.</div>') + '</div>' +
        '</section>' +

        '<section>' +
          '<h3 class="section-heading"><span>Transparent Source Ledger</span><span>' + saint.sources.length + ' cited sources</span></h3>' +
          (magSources.length ? '<div class="source-group-title">Magisterial &amp; Official Liturgical Sources</div>' + magSources.map(renderSourceCard).join("") : '') +
          (otherSources.length ? '<div class="source-group-title">Primary / Patristic &amp; Trustworthy Scholarly Sources</div>' + otherSources.map(renderSourceCard).join("") : '') +
        '</section>' +
      '</div>';
  }

  function getCalendarEntries(filteredSaints) {
    var sourceSaints = filteredSaints || SAINTS;
    var entries = [];
    sourceSaints.forEach(function (saint) {
      saint.feastDays.forEach(function (feast) {
        if (state.filtersEnabled && !matchesFeastFilters(feast)) return;
        entries.push({ saint: saint, feast: feast });
      });
    });
    entries.sort(function (a, b) {
      if (a.feast.month !== b.feast.month) return a.feast.month - b.feast.month;
      if (a.feast.day !== b.feast.day) return a.feast.day - b.feast.day;
      return a.saint.name.localeCompare(b.saint.name);
    });
    return entries;
  }

  function renderCalendar(filteredSaints) {
    var sourceSaints = filteredSaints || getFilteredSaints();
    var allEntries = getCalendarEntries(sourceSaints);

    var calNoteEl = document.getElementById("calendar-filter-note");
    if (calNoteEl) {
      calNoteEl.textContent = allEntries.length + " matching feasts across " + sourceSaints.length + " catalog entries";
    }

    var monthCounts = {};
    for (var m = 1; m <= 12; m++) monthCounts[m] = 0;
    allEntries.forEach(function (e) { monthCounts[e.feast.month] += 1; });

    var stripEl = document.getElementById("month-strip");
    var stripHtml = "";
    for (var i = 1; i <= 12; i++) {
      var active = state.selectedMonth === i && state.calendarDisplayMode === "grid";
      stripHtml +=
        '<button type="button" class="month-btn ' + (active ? "is-active" : "") + '" data-month="' + i + '">' +
          '<span class="month-btn-name">' + MONTH_SHORT[i - 1] + '</span>' +
          '<span class="month-btn-count">' + monthCounts[i] + '</span>' +
        '</button>';
    }
    stripHtml +=
      '<button type="button" class="month-btn ' + (state.calendarDisplayMode === "ledger" ? "is-active" : "") + '" data-month="ALL">' +
        '<span class="month-btn-name">All Year</span>' +
        '<span class="month-btn-count">' + allEntries.length + '</span>' +
      '</button>';
    stripEl.innerHTML = stripHtml;

    var bodyEl = document.getElementById("calendar-content");
    if (state.calendarDisplayMode === "ledger" || state.selectedMonth === "ALL") {
      if (!allEntries.length) {
        bodyEl.innerHTML = '<div class="empty-table-state">No feasts match your active top filter bar criteria.</div>';
        return;
      }
      bodyEl.innerHTML =
        '<div class="calendar-ledger-list">' +
          allEntries.map(function (item) {
            var sel = item.saint.id === state.selectedSaintId;
            var rankMeta = getFeastRankMeta(item.feast);
            return '<div class="ledger-feast-row ' + rankMeta.cls + (sel ? " is-selected" : "") + '" data-cal-saint="' + esc(item.saint.id) + '">' +
                     '<div class="ledger-date-col">' + esc(item.feast.displayDate) + '</div>' +
                     '<div>' +
                       '<div style="font-family:var(--font-serif);font-size:17px;font-weight:700;">' + esc(item.saint.name) + '</div>' +
                       '<div style="font-size:11.5px;color:var(--ink-secondary);">' + esc(item.feast.note || item.saint.stateInLife) + '</div>' +
                     '</div>' +
                     '<div style="display:flex;justify-content:flex-end;">' +
                       '<span class="table-feast-chip ' + rankMeta.cls + '">' +
                         '<span class="table-feast-date">' + esc(item.feast.displayDate) + '</span>' +
                         '<span class="table-feast-rank">' + esc(rankMeta.label) + '</span>' +
                       '</span>' +
                     '</div>' +
                   '</div>';
          }).join("") +
        '</div>';
      return;
    }

    var month = Number(state.selectedMonth) || 11;
    var firstDay = new Date(2026, month - 1, 1).getDay();
    var daysInMonth = new Date(2026, month, 0).getDate();
    var monthEntries = allEntries.filter(function (e) { return e.feast.month === month; });
    var byDay = {};
    monthEntries.forEach(function (e) {
      if (!byDay[e.feast.day]) byDay[e.feast.day] = [];
      byDay[e.feast.day].push(e);
    });

    var gridHtml = '<div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:6px;">' +
                   '<strong style="font-family:var(--font-serif);font-size:20px;">' + MONTH_NAMES[month - 1] + ' 2026</strong>' +
                   '<span class="cell-mono">' + monthEntries.length + ' feast entries in ' + MONTH_SHORT[month - 1] + '</span>' +
                   '</div>';
    if (!monthEntries.length) {
      gridHtml += '<div style="margin-bottom:10px;padding:7px 10px;background:var(--bg-vellum);border:1px solid var(--border-hairline);border-radius:6px;font-size:12px;color:var(--ink-secondary);">' +
                  'No matching feasts fall in ' + MONTH_NAMES[month - 1] + ' under the current top filters. Use the month strip or <strong>All Year</strong> to browse all observances.' +
                  '</div>';
    }
    gridHtml += '<div class="calendar-grid">';
    WEEKDAYS.forEach(function (wd) {
      gridHtml += '<div style="text-align:center;font-size:10.5px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);padding-bottom:3px;">' + wd + '</div>';
    });
    for (var pad = 0; pad < firstDay; pad++) {
      gridHtml += '<div class="cal-day-cell" style="opacity:0.38;background:var(--bg-vellum);"></div>';
    }
    for (var d = 1; d <= daysInMonth; d++) {
      var list = byDay[d] || [];
      var isTargetDay = state.focusedCalendarDay &&
        state.focusedCalendarDay.month === month &&
        state.focusedCalendarDay.day === d;
      gridHtml += '<div id="cal-day-' + month + '-' + d + '" class="cal-day-cell ' + (list.length ? "has-feast" : "") + (isTargetDay ? " is-target-day" : "") + '">' +
                    '<div class="cal-day-num">' + d + '</div>' +
                    list.map(function (item) {
                      var sel = item.saint.id === state.selectedSaintId;
                      var rankMeta = getFeastRankMeta(item.feast);
                      return '<button type="button" class="cal-feast-chip ' + rankMeta.cls + (sel ? " is-selected" : "") + '" data-cal-saint="' + esc(item.saint.id) + '" title="' + esc(item.saint.name + " — " + rankMeta.label + " (" + item.feast.calendar + ")") + '">' +
                               '<span class="cal-feast-name">' + esc(item.saint.name) + '</span>' +
                               '<span class="cal-feast-rank">' + esc(rankMeta.label) + '</span>' +
                             '</button>';
                    }).join("") +
                  '</div>';
    }
    gridHtml += '</div>';
    bodyEl.innerHTML = gridHtml;
  }

  function syncStageModeDOM(selectedSaint) {
    var stageCard = document.getElementById("stage-panel-card");
    var rowResizer = document.getElementById("row-resizer");
    var reopenBtn = document.getElementById("stage-reopen-btn");
    var tableScroll = document.getElementById("table-scroll-container");
    var expandBtn = document.getElementById("stage-expand-btn");
    var closeBtn = document.getElementById("stage-close-btn");
    var mapVp = document.getElementById("map-viewport");
    var netVp = document.getElementById("network-viewport");
    var mapCtrls = document.getElementById("map-controls-group");
    var netCtrls = document.getElementById("network-controls-group");
    var mapLeg = document.getElementById("map-legend");
    var netLeg = document.getElementById("network-legend");
    var labelEl = document.getElementById("stage-active-label");

    var isMap = state.stageMode === "map";
    if (stageCard) stageCard.classList.toggle("is-hidden", !state.stageOpen);
    if (rowResizer) rowResizer.classList.toggle("is-hidden", !state.stageOpen);
    if (reopenBtn) reopenBtn.classList.toggle("is-hidden", state.stageOpen);
    if (tableScroll) tableScroll.classList.toggle("is-stage-closed", !state.stageOpen);
    if (expandBtn) expandBtn.textContent = state.stageExpanded ? "Compact" : "Expand";
    if (closeBtn) closeBtn.textContent = isMap ? "Close Map" : "Close Graph";

    mapVp.classList.toggle("is-hidden", !isMap);
    mapCtrls.classList.toggle("is-hidden", !isMap);
    mapLeg.classList.toggle("is-hidden", !isMap);

    netVp.classList.toggle("is-hidden", isMap);
    netCtrls.classList.toggle("is-hidden", isMap);
    netLeg.classList.toggle("is-hidden", isMap);

    Array.prototype.forEach.call(document.querySelectorAll("[data-stage-mode]"), function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-stage-mode") === state.stageMode);
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-pin-style]"), function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-pin-style") === state.mapPinStyle);
    });

    if (labelEl && selectedSaint) {
      if (isMap) {
        labelEl.textContent = selectedSaint.name + " (" + selectedSaint.locations.length + " pins)";
      } else {
        var linkCount = networkController ? networkController.getDirectCount(selectedSaint.id) : (selectedSaint.associations || []).length;
        labelEl.textContent = selectedSaint.name + " (" + linkCount + " direct links)";
      }
    }
  }

  function renderAll() {
    var filtered = getFilteredSaints();
    var sorted = getSortedSaints(filtered);

    var selectedSaint = SAINT_MAP[state.selectedSaintId] || sorted[0] || SAINTS[0];
    if (selectedSaint && state.selectedSaintId !== selectedSaint.id) {
      state.selectedSaintId = selectedSaint.id;
    }

    syncFilterControlsDOM(filtered.length);
    syncStageModeDOM(selectedSaint);

    var workbenchLeft = document.getElementById("workbench-left");
    var calendarLeft = document.getElementById("calendar-left");
    var tabWorkbench = document.getElementById("tab-workbench");
    var tabCalendar = document.getElementById("tab-calendar");

    if (state.activeView === "workbench") {
      workbenchLeft.classList.remove("is-hidden");
      calendarLeft.classList.add("is-hidden");
      tabWorkbench.classList.add("is-active");
      tabCalendar.classList.remove("is-active");
    } else {
      workbenchLeft.classList.add("is-hidden");
      calendarLeft.classList.remove("is-hidden");
      tabWorkbench.classList.remove("is-active");
      tabCalendar.classList.add("is-active");
    }

    renderOnThisDayBanner();
    renderEraScrubber(selectedSaint);
    renderTable(sorted);
    renderInspector(selectedSaint);
    if (state.activeView === "calendar") {
      renderCalendar(filtered);
    }

    if (state.stageOpen && mapController && state.stageMode === "map") {
      mapController.render({
        filteredSaints: filtered,
        selectedSaint: selectedSaint,
        hoveredSaintId: state.hoveredSaintId,
        focusedLocId: state.focusedLocId,
        mapPinMode: state.mapPinMode
      });
    }

    if (state.stageOpen && networkController && state.stageMode === "network") {
      clearTimeout(networkRenderTimer);
      networkController.render({
        selectedSaint: selectedSaint,
        filteredSaints: filtered,
        scope: state.networkScope
      });
    }
  }

  function stepOnThisDay(direction) {
    if (direction === "today") {
      state.otdDate = getTodayTuple();
      renderOnThisDayBanner();
      return;
    }

    var curScore = state.otdDate.month * 100 + state.otdDate.day;
    var nextDayObj = null;

    if (direction === "next") {
      for (var i = 0; i < DISTINCT_FEAST_DAYS.length; i++) {
        var score = DISTINCT_FEAST_DAYS[i].month * 100 + DISTINCT_FEAST_DAYS[i].day;
        if (score > curScore) {
          nextDayObj = DISTINCT_FEAST_DAYS[i];
          break;
        }
      }
      if (!nextDayObj) nextDayObj = DISTINCT_FEAST_DAYS[0];
    } else {
      for (var j = DISTINCT_FEAST_DAYS.length - 1; j >= 0; j--) {
        var bScore = DISTINCT_FEAST_DAYS[j].month * 100 + DISTINCT_FEAST_DAYS[j].day;
        if (bScore < curScore) {
          nextDayObj = DISTINCT_FEAST_DAYS[j];
          break;
        }
      }
      if (!nextDayObj) nextDayObj = DISTINCT_FEAST_DAYS[DISTINCT_FEAST_DAYS.length - 1];
    }

    state.otdDate = { month: nextDayObj.month, day: nextDayObj.day, isToday: false };
    renderOnThisDayBanner();
  }

  function bindEvents() {
    var orderTooltipEl = document.getElementById("order-tooltip");

    function hideOrderTooltip() {
      if (orderTooltipEl) {
        orderTooltipEl.classList.add("is-hidden");
      }
    }

    function showOrderTooltip(el) {
      if (!orderTooltipEl || !el) return;
      var code = el.getAttribute("data-order-code") || "";
      var full = el.getAttribute("data-order-full") || "";
      var common = el.getAttribute("data-order-common") || "";
      if (!full && !code) return;

      orderTooltipEl.innerHTML =
        '<span class="order-tooltip-code">' + esc(code) + '</span>' +
        '<span class="order-tooltip-full">' + esc(full) + '</span>' +
        (common ? '<span class="order-tooltip-common">(' + esc(common) + ')</span>' : '');
      orderTooltipEl.classList.remove("is-hidden");

      var elRect = el.getBoundingClientRect();
      var tipRect = orderTooltipEl.getBoundingClientRect();
      var top = elRect.top - tipRect.height - 7;
      if (top < 8) {
        top = elRect.bottom + 7;
      }
      var left = elRect.left + elRect.width / 2 - tipRect.width / 2;
      left = Math.max(10, Math.min(global.innerWidth - tipRect.width - 10, left));

      orderTooltipEl.style.left = Math.round(left) + "px";
      orderTooltipEl.style.top = Math.round(top) + "px";
    }

    document.addEventListener("mouseover", function (e) {
      var badge = e.target.closest ? e.target.closest(".has-order-tooltip") : null;
      if (!badge) return;
      if (e.relatedTarget && badge.contains(e.relatedTarget)) return;
      showOrderTooltip(badge);
    });

    document.addEventListener("mouseout", function (e) {
      var badge = e.target.closest ? e.target.closest(".has-order-tooltip") : null;
      if (!badge) return;
      if (e.relatedTarget && badge.contains(e.relatedTarget)) return;
      hideOrderTooltip();
    });

    document.addEventListener("scroll", hideOrderTooltip, true);
    document.addEventListener("mousedown", hideOrderTooltip);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") hideOrderTooltip();
    });

    // Palette mock switcher
    var paletteSwitcher = document.getElementById("palette-switcher");
    if (paletteSwitcher) {
      paletteSwitcher.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-palette]");
        if (!btn) return;
        setPalette(btn.getAttribute("data-palette"), true);
      });
    }

    // View switcher
    document.getElementById("tab-workbench").addEventListener("click", function () {
      state.activeView = "workbench";
      renderAll();
      if (mapController && state.stageMode === "map" && state.stageOpen) mapController.invalidateSize(true);
    });
    document.getElementById("tab-calendar").addEventListener("click", function () {
      state.activeView = "calendar";
      renderAll();
    });

    // Stage switcher (Map vs Lineage Network)
    Array.prototype.forEach.call(document.querySelectorAll("[data-stage-mode]"), function (btn) {
      btn.addEventListener("click", function () {
        state.stageMode = btn.getAttribute("data-stage-mode");
        renderAll();
        if (state.stageMode === "map" && state.stageOpen && mapController) {
          mapController.invalidateSize(true);
        }
      });
    });

    // Network Scope segmented buttons
    Array.prototype.forEach.call(document.querySelectorAll("[data-net-scope]"), function (btn) {
      btn.addEventListener("click", function () {
        state.networkScope = btn.getAttribute("data-net-scope");
        Array.prototype.forEach.call(document.querySelectorAll("[data-net-scope]"), function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderAll();
      });
    });

    // On This Day banner interactions
    document.getElementById("on-this-day-banner").addEventListener("click", function (e) {
      var pill = e.target.closest("[data-otd-saint]");
      if (pill) {
        selectSaint(pill.getAttribute("data-otd-saint"), {
          ensureVisible: true,
          scrollInspectorTop: true
        });
        return;
      }
      var stepBtn = e.target.closest("[data-otd-step]");
      if (stepBtn) {
        stepOnThisDay(stepBtn.getAttribute("data-otd-step"));
      }
    });

    // Era scrubber interactions
    document.getElementById("era-scrubber").addEventListener("click", function (e) {
      var preset = e.target.closest("[data-era-min]");
      if (preset) {
        state.filtersEnabled = true;
        state.centuryRange = [
          Number(preset.getAttribute("data-era-min")),
          Number(preset.getAttribute("data-era-max"))
        ];
        renderAll();
        return;
      }
      var bar = e.target.closest("[data-century]");
      if (bar) {
        state.filtersEnabled = true;
        var c = Number(bar.getAttribute("data-century"));
        if (e.shiftKey) {
          var anchor = state.centuryRange[0] === state.centuryRange[1] ? state.centuryRange[0] : c;
          state.centuryRange = [Math.min(anchor, c), Math.max(anchor, c)];
        } else if (state.centuryRange[0] === c && state.centuryRange[1] === c) {
          state.centuryRange = [1, 21];
        } else {
          state.centuryRange = [c, c];
        }
        renderAll();
      }
    });

    // Search input
    var searchEl = document.getElementById("search-input");
    searchEl.addEventListener("input", function (e) {
      state.searchQuery = e.target.value;
      renderAll();
    });
    document.getElementById("search-clear-btn").addEventListener("click", function () {
      state.searchQuery = "";
      renderAll();
      searchEl.focus();
    });

    // Top filter bar action buttons & inline active filter pills
    document.getElementById("toggle-filters-enabled-btn").addEventListener("click", function () {
      if (!getActiveFilterChips().length) return;
      state.filtersEnabled = !state.filtersEnabled;
      renderAll();
    });
    document.getElementById("reset-filters-btn").addEventListener("click", function () {
      resetAllFilters();
      populatePatronageDatalist();
      renderAll();
    });
    document.getElementById("edit-filters-btn").addEventListener("click", function () {
      state.filtersExpanded = !state.filtersExpanded;
      syncFilterControlsDOM(getFilteredSaints().length);
    });
    document.getElementById("close-filters-drawer-btn").addEventListener("click", function () {
      state.filtersExpanded = false;
      syncFilterControlsDOM(getFilteredSaints().length);
    });

    document.getElementById("inline-filter-pills").addEventListener("click", function (e) {
      var chipBtn = e.target.closest("[data-clear-chip]");
      if (!chipBtn) return;
      var key = chipBtn.getAttribute("data-clear-chip");
      var match = getActiveFilterChips().find(function (c) { return c.key === key; });
      if (match) {
        match.clear();
        if (!getActiveFilterChips().length) {
          state.filtersEnabled = true;
        }
        renderAll();
      }
    });

    // Status pills (inside drawer)
    Array.prototype.forEach.call(document.querySelectorAll(".status-pill"), function (btn) {
      btn.addEventListener("click", function () {
        state.filtersEnabled = true;
        state.statusFilter = btn.getAttribute("data-status");
        renderAll();
      });
    });

    // Distinction toggles
    document.getElementById("toggle-doctors").addEventListener("click", function () {
      state.filtersEnabled = true;
      state.onlyDoctors = !state.onlyDoctors;
      renderAll();
    });
    document.getElementById("toggle-martyrs").addEventListener("click", function () {
      state.filtersEnabled = true;
      state.onlyMartyrs = !state.onlyMartyrs;
      renderAll();
    });

    // Patronage & Symbol inputs
    var patInput = document.getElementById("patronage-input");
    patInput.addEventListener("input", function (e) {
      state.filtersEnabled = true;
      state.patronageFilter = e.target.value;
      renderAll();
    });
    document.getElementById("patronage-clear-btn").addEventListener("click", function () {
      state.filtersEnabled = true;
      state.patronageFilter = "";
      if (!getActiveFilterChips().length) state.filtersEnabled = true;
      renderAll();
      patInput.focus();
    });

    // Advanced drawer inputs & selects
    var symInput = document.getElementById("symbol-input");
    symInput.addEventListener("input", function (e) {
      state.filtersEnabled = true;
      state.symbolFilter = e.target.value;
      renderAll();
    });
    document.getElementById("symbol-clear-btn").addEventListener("click", function () {
      state.filtersEnabled = true;
      state.symbolFilter = "";
      renderAll();
      symInput.focus();
    });

    document.getElementById("patronage-cat-select").addEventListener("change", function (e) {
      state.filtersEnabled = true;
      state.patronageCategory = e.target.value;
      populatePatronageDatalist();
      renderAll();
    });

    [
      ["birth-min", "birthMin"],
      ["birth-max", "birthMax"],
      ["death-min", "deathMin"],
      ["death-max", "deathMax"],
      ["canon-min", "canonMin"],
      ["canon-max", "canonMax"]
    ].forEach(function (pair) {
      document.getElementById(pair[0]).addEventListener("input", function (e) {
        state.filtersEnabled = true;
        state[pair[1]] = e.target.value;
        renderAll();
      });
    });

    [
      ["canon-mode-select", "canonModeFilter"],
      ["order-select", "orderFilter"],
      ["vocation-select", "vocationFilter"],
      ["country-select", "countryFilter"],
      ["loc-type-select", "locTypeFilter"],
      ["feast-rank-select", "feastRankFilter"],
      ["feast-color-select", "feastColorFilter"],
      ["source-tier-select", "sourceTierFilter"]
    ].forEach(function (pair) {
      document.getElementById(pair[0]).addEventListener("change", function (e) {
        state.filtersEnabled = true;
        state[pair[1]] = e.target.value;
        renderAll();
      });
    });

    document.getElementById("feast-month-select").addEventListener("change", function (e) {
      state.filtersEnabled = true;
      state.feastMonthFilter = e.target.value;
      if (state.feastMonthFilter !== "ALL") {
        state.selectedMonth = Number(state.feastMonthFilter);
        state.calendarDisplayMode = "grid";
      }
      renderAll();
    });

    // Calendar shortcut button to open unified top filter drawer
    var calOpenBtn = document.getElementById("calendar-open-filters-btn");
    if (calOpenBtn) {
      calOpenBtn.addEventListener("click", function () {
        state.filtersExpanded = true;
        syncFilterControlsDOM(getFilteredSaints().length);
        var rankEl = document.getElementById("feast-rank-select");
        if (rankEl) rankEl.focus();
      });
    }

    // Sortable table headers
    Array.prototype.forEach.call(document.querySelectorAll(".sort-btn"), function (btn) {
      btn.addEventListener("click", function () {
        var col = btn.getAttribute("data-sort");
        if (state.sortColumn === col) {
          state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        } else {
          state.sortColumn = col;
          state.sortDir = "asc";
        }
        renderAll();
      });
    });

    // Table row click & hover
    var tbody = document.getElementById("saint-table-body");
    tbody.addEventListener("click", function (e) {
      var tr = e.target.closest("tr[data-saint-id]");
      if (!tr) return;
      selectSaint(tr.getAttribute("data-saint-id"), { scrollInspectorTop: true });
    });
    tbody.addEventListener("mouseover", function (e) {
      if (state.stageMode !== "map" || !state.stageOpen) return;
      var tr = e.target.closest("tr[data-saint-id]");
      var nextHover = tr ? tr.getAttribute("data-saint-id") : null;
      if (nextHover !== state.hoveredSaintId) {
        state.hoveredSaintId = nextHover;
        if (mapController) {
          mapController.render({
            filteredSaints: getFilteredSaints(),
            selectedSaint: SAINT_MAP[state.selectedSaintId],
            hoveredSaintId: state.hoveredSaintId,
            focusedLocId: state.focusedLocId,
            mapPinMode: state.mapPinMode
          }, true);
        }
      }
    });
    tbody.addEventListener("mouseleave", function () {
      if (state.hoveredSaintId) {
        state.hoveredSaintId = null;
        if (mapController && state.stageMode === "map" && state.stageOpen) {
          mapController.render({
            filteredSaints: getFilteredSaints(),
            selectedSaint: SAINT_MAP[state.selectedSaintId],
            hoveredSaintId: null,
            focusedLocId: state.focusedLocId,
            mapPinMode: state.mapPinMode
          }, true);
        }
      }
    });

    // Map Pin Mode segmented toggle
    Array.prototype.forEach.call(document.querySelectorAll("[data-pin-mode]"), function (btn) {
      btn.addEventListener("click", function () {
        state.mapPinMode = btn.getAttribute("data-pin-mode");
        Array.prototype.forEach.call(document.querySelectorAll("[data-pin-mode]"), function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderAll();
      });
    });

    // Map Pin Style switcher (Teardrop | Medallion | Minimal | 1-2-3)
    Array.prototype.forEach.call(document.querySelectorAll("[data-pin-style]"), function (btn) {
      btn.addEventListener("click", function () {
        state.mapPinStyle = btn.getAttribute("data-pin-style");
        if (mapController) mapController.setPinStyle(state.mapPinStyle);
        syncStageModeDOM(SAINT_MAP[state.selectedSaintId]);
      });
    });

    // Map Style toggle (Leaflet vs Vector)
    Array.prototype.forEach.call(document.querySelectorAll("[data-map-style]"), function (btn) {
      btn.addEventListener("click", function () {
        var style = btn.getAttribute("data-map-style");
        if (style === "leaflet" && mapController && !mapController.hasLeaflet) {
          showToast("Offline or Leaflet CDN unavailable — using Archival Vector Map");
          return;
        }
        Array.prototype.forEach.call(document.querySelectorAll("[data-map-style]"), function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        if (mapController) mapController.setMode(style);
      });
    });

    // Shared stage Expand/Collapse height & Close/Reopen stage
    document.getElementById("stage-expand-btn").addEventListener("click", function () {
      var targetRatio = state.stageExpanded ? state.savedCompactRowRatio : EXPANDED_ROW_RATIO;
      document.getElementById("map-viewport").classList.toggle("is-expanded", !state.stageExpanded);
      document.getElementById("network-viewport").classList.toggle("is-expanded", !state.stageExpanded);
      applyRowRatio(targetRatio, true, true);
      syncStageModeDOM(SAINT_MAP[state.selectedSaintId]);
      if (mapController && state.stageMode === "map" && state.stageOpen) {
        setTimeout(function () {
          syncMapViewportSize(true);
        }, 60);
      }
    });

    // VS Code-style 3-dot ratio resizers
    var colResizer = document.getElementById("col-resizer");
    if (colResizer) {
      var draggingCol = false;

      colResizer.addEventListener("pointerdown", function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        draggingCol = true;
        colResizer.classList.add("is-dragging");
        document.body.classList.add("is-resizing-col");
        if (colResizer.setPointerCapture) {
          try { colResizer.setPointerCapture(e.pointerId); } catch (err) {}
        }
      });

      colResizer.addEventListener("pointermove", function (e) {
        if (!draggingCol) return;
        var shell = document.querySelector(".workbench-shell");
        if (!shell) return;
        var cs = global.getComputedStyle(shell);
        var padL = parseFloat(cs.paddingLeft) || 0;
        var padR = parseFloat(cs.paddingRight) || 0;
        var rect = shell.getBoundingClientRect();
        var resizerW = colResizer.getBoundingClientRect().width || 14;
        var availW = rect.width - padL - padR - resizerW;
        if (availW <= 0) return;
        var minLeft = Math.max(0.35, 380 / availW);
        var maxLeft = Math.min(0.78, 1 - 300 / availW);
        var raw = (e.clientX - (rect.left + padL) - resizerW / 2) / availW;
        applyColRatio(Math.max(minLeft, Math.min(maxLeft, raw)), false, false);
      });

      function endColDrag(e) {
        if (!draggingCol) return;
        draggingCol = false;
        colResizer.classList.remove("is-dragging");
        document.body.classList.remove("is-resizing-col");
        if (e && colResizer.releasePointerCapture) {
          try { colResizer.releasePointerCapture(e.pointerId); } catch (err) {}
        }
        applyColRatio(state.colRatio, true, true);
      }

      colResizer.addEventListener("pointerup", endColDrag);
      colResizer.addEventListener("pointercancel", endColDrag);
      colResizer.addEventListener("dblclick", function () {
        applyColRatio(DEFAULT_COL_RATIO, true, true);
      });
      colResizer.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          applyColRatio(state.colRatio - 0.02, true, true);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          applyColRatio(state.colRatio + 0.02, true, true);
        } else if (e.key === "Enter" || e.key === "Home") {
          e.preventDefault();
          applyColRatio(DEFAULT_COL_RATIO, true, true);
        }
      });
    }

    var rowResizer = document.getElementById("row-resizer");
    if (rowResizer) {
      var draggingRow = false;

      rowResizer.addEventListener("pointerdown", function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        draggingRow = true;
        rowResizer.classList.add("is-dragging");
        document.body.classList.add("is-resizing-row");
        if (rowResizer.setPointerCapture) {
          try { rowResizer.setPointerCapture(e.pointerId); } catch (err) {}
        }
      });

      rowResizer.addEventListener("pointermove", function (e) {
        if (!draggingRow) return;
        var leftCol = document.getElementById("workbench-left");
        if (!leftCol) return;
        var rect = leftCol.getBoundingClientRect();
        var resizerH = rowResizer.getBoundingClientRect().height || 12;
        var availH = rect.height - resizerH;
        if (availH <= 0) return;
        var minTop = Math.max(0.28, 220 / availH);
        var maxTop = Math.min(0.75, 1 - 150 / availH);
        var raw = (e.clientY - rect.top - resizerH / 2) / availH;
        var clamped = Math.max(minTop, Math.min(maxTop, raw));
        document.getElementById("map-viewport").classList.toggle("is-expanded", clamped >= 0.57);
        document.getElementById("network-viewport").classList.toggle("is-expanded", clamped >= 0.57);
        applyRowRatio(clamped, false, false);
      });

      function endRowDrag(e) {
        if (!draggingRow) return;
        draggingRow = false;
        rowResizer.classList.remove("is-dragging");
        document.body.classList.remove("is-resizing-row");
        if (e && rowResizer.releasePointerCapture) {
          try { rowResizer.releasePointerCapture(e.pointerId); } catch (err) {}
        }
        applyRowRatio(state.rowRatio, true, true);
      }

      rowResizer.addEventListener("pointerup", endRowDrag);
      rowResizer.addEventListener("pointercancel", endRowDrag);
      rowResizer.addEventListener("dblclick", function () {
        document.getElementById("map-viewport").classList.remove("is-expanded");
        document.getElementById("network-viewport").classList.remove("is-expanded");
        applyRowRatio(DEFAULT_ROW_RATIO, true, true);
      });
      rowResizer.addEventListener("keydown", function (e) {
        if (e.key === "ArrowUp") {
          e.preventDefault();
          applyRowRatio(state.rowRatio - 0.02, true, true);
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          applyRowRatio(state.rowRatio + 0.02, true, true);
        } else if (e.key === "Enter" || e.key === "Home") {
          e.preventDefault();
          document.getElementById("map-viewport").classList.remove("is-expanded");
          document.getElementById("network-viewport").classList.remove("is-expanded");
          applyRowRatio(DEFAULT_ROW_RATIO, true, true);
        }
      });
    }

    document.getElementById("stage-close-btn").addEventListener("click", function () {
      state.stageOpen = false;
      renderAll();
    });

    document.getElementById("stage-reopen-btn").addEventListener("click", function () {
      state.stageOpen = true;
      renderAll();
      if (mapController && state.stageMode === "map") {
        mapController.invalidateSize(true);
      }
    });

    // Inspector delegated clicks (feast days, locations, associated saints, tags, citations)
    var inspector = document.getElementById("inspector-card");
    inspector.addEventListener("click", function (e) {
      var feastBtn = e.target.closest("[data-feast-month][data-feast-day]");
      if (feastBtn) {
        var fMonth = Number(feastBtn.getAttribute("data-feast-month"));
        var fDay = Number(feastBtn.getAttribute("data-feast-day"));
        var curSaintId = state.selectedSaintId;
        var visibleOnCal = getCalendarEntries(getFilteredSaints()).some(function (entry) {
          return entry.saint.id === curSaintId && entry.feast.month === fMonth && entry.feast.day === fDay;
        });
        if (!visibleOnCal) {
          resetAllFilters();
          populatePatronageDatalist();
          showToast("Filters cleared to display " + MONTH_SHORT[fMonth - 1] + " " + fDay + " on the calendar");
        }
        state.activeView = "calendar";
        state.calendarDisplayMode = "grid";
        state.selectedMonth = fMonth;
        state.focusedCalendarDay = { month: fMonth, day: fDay };
        renderAll();
        /* Keep the top of the page stationary when jumping to a feast near the bottom of the calendar grid */
        if (global.scrollY > 0) {
          global.scrollTo({ top: 0, behavior: "smooth" });
        }
        var dayCell = document.getElementById("cal-day-" + fMonth + "-" + fDay);
        if (dayCell) {
          dayCell.scrollIntoView({ block: "nearest", behavior: "smooth" });
          dayCell.classList.add("is-highlighted");
          setTimeout(function () { dayCell.classList.remove("is-highlighted"); }, 1600);
        }
        return;
      }

      var locBtn = e.target.closest("[data-loc-id]");
      if (locBtn) {
        var locId = locBtn.getAttribute("data-loc-id");
        var mapWasHidden = state.activeView !== "workbench" || state.stageMode !== "map" || !state.stageOpen;
        state.focusedLocId = locId;
        state.activeView = "workbench";
        state.stageMode = "map";
        state.stageOpen = true;
        renderAll();
        if (mapController) {
          if (mapWasHidden) {
            mapController.invalidateSize(true);
          }
          mapController.focusLocation(SAINT_MAP[state.selectedSaintId], locId);
        }
        return;
      }

      var assocBtn = e.target.closest("[data-target-saint]");
      if (assocBtn) {
        selectSaint(assocBtn.getAttribute("data-target-saint"), {
          ensureVisible: true,
          scrollInspectorTop: true
        });
        return;
      }

      var patBtn = e.target.closest("[data-filter-patronage]");
      if (patBtn) {
        state.filtersEnabled = true;
        state.patronageCategory = "ALL";
        state.patronageFilter = patBtn.getAttribute("data-filter-patronage");
        state.activeView = "workbench";
        populatePatronageDatalist();
        renderAll();
        showToast("Filtered Patronage by \"" + state.patronageFilter + "\"");
        return;
      }

      var symBtn = e.target.closest("[data-filter-symbol]");
      if (symBtn) {
        state.filtersEnabled = true;
        state.symbolFilter = symBtn.getAttribute("data-filter-symbol");
        state.activeView = "workbench";
        renderAll();
        showToast("Filtered Symbol by \"" + state.symbolFilter + "\"");
        return;
      }

      var citeBtn = e.target.closest("[data-source-id]");
      if (citeBtn) {
        var srcId = citeBtn.getAttribute("data-source-id");
        var targetCard = document.getElementById("source-card-" + srcId);
        if (targetCard) {
          targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
          targetCard.classList.add("is-highlighted");
          setTimeout(function () { targetCard.classList.remove("is-highlighted"); }, 1600);
        }
      }
    });

    // Calendar delegated clicks
    document.getElementById("month-strip").addEventListener("click", function (e) {
      var btn = e.target.closest(".month-btn[data-month]");
      if (!btn) return;
      state.focusedCalendarDay = null;
      var val = btn.getAttribute("data-month");
      if (val === "ALL") {
        state.calendarDisplayMode = "ledger";
        state.selectedMonth = "ALL";
      } else {
        state.calendarDisplayMode = "grid";
        state.selectedMonth = Number(val);
      }
      renderCalendar();
    });

    document.getElementById("calendar-content").addEventListener("click", function (e) {
      var chip = e.target.closest("[data-cal-saint]");
      if (!chip) return;
      selectSaint(chip.getAttribute("data-cal-saint"), { scrollInspectorTop: true });
    });

    // Keyboard Up/Down navigation across filtered table
    global.addEventListener("keydown", function (e) {
      if (state.activeView !== "workbench") return;
      var activeEl = document.activeElement;
      /* Don't advance table rows when the user is adjusting a focused pane resizer with arrow keys */
      if (activeEl && activeEl.classList && activeEl.classList.contains("pane-resizer")) return;
      var tag = activeEl ? activeEl.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "select" || tag === "textarea") return;
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;

      var sorted = getSortedSaints(getFilteredSaints());
      if (!sorted.length) return;
      e.preventDefault();
      var idx = sorted.findIndex(function (s) { return s.id === state.selectedSaintId; });
      if (idx === -1) idx = 0;
      else if (e.key === "ArrowDown") idx = Math.min(sorted.length - 1, idx + 1);
      else idx = Math.max(0, idx - 1);

      var nextSaint = sorted[idx];
      selectSaint(nextSaint.id, { scrollInspectorTop: false, fastSelection: true, isRepeat: !!e.repeat });
      var rowEl = document.querySelector('#saint-table-body tr[data-saint-id="' + nextSaint.id + '"]');
      if (rowEl) rowEl.scrollIntoView({ block: "nearest" });
    });
  }

  function init() {
    initPalette();
    initFromHash();
    initSavedPaneRatios();
    populateDynamicFilterOptions();

    mapController = new global.SaintMapController({
      leafletId: "leaflet-map",
      vectorId: "vector-map",
      initialPinStyle: state.mapPinStyle,
      onPinSelect: function (saintId, locId) {
        selectSaint(saintId, { locId: locId, ensureVisible: true });
      },
      onModeAutoChange: function (newMode) {
        Array.prototype.forEach.call(document.querySelectorAll("[data-map-style]"), function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-map-style") === newMode);
        });
      }
    });

    networkController = new global.SaintNetworkController({
      containerId: "network-viewport",
      allSaints: SAINTS,
      onNodeSelect: function (saintId) {
        selectSaint(saintId, { ensureVisible: true, scrollInspectorTop: true });
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-map-style]"), function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-map-style") === mapController.mode);
    });

    bindEvents();
    if (typeof global.ResizeObserver === "function") {
      var headerEl = document.querySelector(".site-header");
      if (headerEl) {
        var ro = new global.ResizeObserver(function () {
          syncStickyHeaderHeight();
        });
        ro.observe(headerEl);
      }
    }
    global.addEventListener("resize", function () {
      syncStickyHeaderHeight();
      if (mapController && state.activeView === "workbench" && state.stageMode === "map" && state.stageOpen) {
        mapController.invalidateSize(false);
      }
    });
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
