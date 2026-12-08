/**
 * Sanctorum Map Controller
 * Supports Leaflet (Esri World_Light_Gray_Base + zoom-gated World_Light_Gray_Reference)
 * AND an integrated interactive SVG Vector Cartographic renderer (offline fallback or toggle).
 */
(function (global) {
  "use strict";

  var PIN_COLORS = {
    birth: "var(--pin-birth)",
    ministry: "var(--pin-ministry)",
    death: "var(--pin-death)",
    relics: "var(--pin-relics)"
  };

  function resolveCssVar(varExpr, fallback) {
    if (!varExpr || varExpr.indexOf("var(") !== 0) return varExpr || fallback;
    var name = varExpr.slice(4, -1).trim();
    try {
      var val = global.getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return val || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function escHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPrecisionLabel(precision) {
    if (precision === "shrine") return "Shrine";
    if (precision === "region") return "Region";
    return "City";
  }

  function getPinColor(type) {
    return PIN_COLORS[type] || "var(--pin-birth)";
  }

  function getPinSpec(pinStyle, isMuted, isSelected) {
    if (isMuted) {
      return { size: [10, 10], anchor: [5, 5], popupAnchor: [0, -5], anchorRatio: [0.5, 0.5], isTeardrop: false };
    }
    if (pinStyle === "teardrop") {
      return { size: [24, 30], anchor: [12, 28], popupAnchor: [0, -26], anchorRatio: [0.5, 28 / 30], isTeardrop: true };
    }
    if (pinStyle === "minimal") {
      return { size: [16, 16], anchor: [8, 8], popupAnchor: [0, -8], anchorRatio: [0.5, 0.5], isTeardrop: false };
    }
    if (pinStyle === "numbered" && !isSelected) {
      return { size: [18, 18], anchor: [9, 9], popupAnchor: [0, -9], anchorRatio: [0.5, 0.5], isTeardrop: false };
    }
    return { size: [22, 22], anchor: [11, 11], popupAnchor: [0, -11], anchorRatio: [0.5, 0.5], isTeardrop: false };
  }

  function createPinSvg(type, pinStyle, stateClass, stopNumber) {
    var color = getPinColor(type);
    var isMuted = stateClass.indexOf("is-muted") !== -1;
    var isHovered = stateClass.indexOf("is-hovered") !== -1;
    var isSelected = stateClass.indexOf("is-selected") !== -1;
    var spec = getPinSpec(pinStyle, isMuted, isSelected);
    var w = spec.size[0];
    var h = spec.size[1];
    var fill = isMuted ? "var(--pin-muted)" : (isHovered ? "var(--slate)" : color);
    var stroke = "var(--pin-stroke)";
    var extraCls = spec.isTeardrop ? " is-teardrop" : "";

    if (isMuted) {
      return '<div class="pin-glyph ' + stateClass + '" style="width:' + w + 'px;height:' + h + 'px;">' +
               '<svg viewBox="0 0 10 10" width="' + w + '" height="' + h + '" aria-hidden="true">' +
                 '<circle cx="5" cy="5" r="3.5" fill="var(--pin-muted)" stroke="' + stroke + '" stroke-width="1.2"/>' +
               '</svg>' +
             '</div>';
    }

    var svgBody = "";
    var vbW = w;
    var vbH = h;

    if (pinStyle === "teardrop") {
      var micro = "";
      if (type === "birth") {
        micro = '<circle cx="12" cy="11" r="2.5" fill="' + fill + '"/>';
      } else if (type === "ministry") {
        micro = '<polygon points="12,7.4 15.6,11 12,14.6 8.4,11" fill="' + fill + '"/>';
      } else if (type === "death") {
        micro = '<path d="M12 7.6v6.8M8.6 11h6.8" stroke="' + fill + '" stroke-width="2" stroke-linecap="round"/>';
      } else {
        micro = '<polygon points="12,7.1 13.1,9.9 15.9,11 13.1,12.1 12,14.9 10.9,12.1 8.1,11 10.9,9.9" fill="' + fill + '"/>';
      }
      svgBody =
        '<path d="M 12,28 C 7.5,21.5 3,16.5 3,11 A 9,9 0 1,1 21,11 C 21,16.5 16.5,21.5 12,28 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<circle cx="12" cy="11" r="5.2" fill="' + stroke + '"/>' +
        micro;
    } else if (pinStyle === "minimal") {
      svgBody =
        '<circle cx="8" cy="8" r="5.5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>' +
        '<circle cx="8" cy="8" r="1.7" fill="' + stroke + '"/>';
    } else if (pinStyle === "numbered") {
      vbW = 22;
      vbH = 22;
      var numText = stopNumber !== undefined && stopNumber !== null ? String(stopNumber) : "•";
      svgBody =
        '<circle cx="11" cy="11" r="9" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
        '<text x="11" y="14.6" text-anchor="middle" font-family="JetBrains Mono,Inter,sans-serif" font-size="10.5" font-weight="700" fill="' + stroke + '">' + escHtml(numText) + '</text>';
    } else {
      // medallion (uniform 22x22)
      var medGlyph = "";
      if (type === "birth") {
        medGlyph = '<circle cx="11" cy="11" r="3.1" fill="' + stroke + '"/>';
      } else if (type === "ministry") {
        medGlyph = '<polygon points="11,6.5 15.5,11 11,15.5 6.5,11" fill="' + stroke + '"/>';
      } else if (type === "death") {
        medGlyph = '<path d="M11 6.8v8.4M6.8 11h8.4" stroke="' + stroke + '" stroke-width="2.1" stroke-linecap="round"/>';
      } else {
        medGlyph = '<polygon points="11,6 12.4,9.6 16,11 12.4,12.4 11,16 9.6,12.4 6,11 9.6,9.6" fill="' + stroke + '"/>';
      }
      svgBody =
        '<circle cx="11" cy="11" r="9" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>' +
        medGlyph;
    }

    return '<div class="pin-glyph ' + stateClass + extraCls + '" style="width:' + w + 'px;height:' + h + 'px;">' +
             '<svg viewBox="0 0 ' + vbW + ' ' + vbH + '" width="' + w + '" height="' + h + '" aria-hidden="true">' + svgBody + '</svg>' +
           '</div>';
  }

  // Equirectangular projection into 1000x500 SVG space
  function project(lat, lng) {
    return {
      x: ((lng + 180) / 360) * 1000,
      y: ((90 - lat) / 180) * 500
    };
  }

  // Simplified geographically anchored continental outlines for the 1000x500 Archival Vector Map
  var VECTOR_LANDMASSES = [
    // North & Central America
    "M 42,69 L 110,55 L 185,48 L 245,52 L 295,62 L 348,106 L 328,124 L 306,133 L 288,156 L 275,181 L 269,176 L 265,163 L 250,169 L 231,178 L 234,193 L 258,192 L 254,205 L 270,218 L 281,225 L 275,230 L 258,218 L 222,202 L 194,186 L 198,175 L 166,158 L 161,147 L 153,114 L 122,92 L 72,82 L 42,69 Z",
    // Greenland
    "M 340,26 L 415,16 L 452,34 L 428,64 L 380,82 L 355,62 L 340,26 Z",
    // South America
    "M 281,225 L 300,219 L 331,222 L 368,244 L 403,267 L 392,294 L 381,314 L 356,338 L 334,376 L 311,403 L 297,385 L 300,347 L 286,283 L 275,256 L 278,236 Z",
    // Britain & Ireland
    "M 484,111 L 490,94 L 486,87 L 497,85 L 505,104 L 497,112 L 484,111 Z",
    "M 472,106 L 481,97 L 483,108 L 474,110 Z",
    // Continental Europe, Mediterranean, Asia & Arabian Peninsula
    "M 475,143 L 475,131 L 485,127 L 495,129 L 488,116 L 506,108 L 525,100 L 525,92 L 533,92 L 535,100 L 553,99 L 569,83 L 550,74 L 542,58 L 575,48 L 635,52 L 730,50 L 845,58 L 945,76 L 962,92 L 928,114 L 875,132 L 853,153 L 842,155 L 838,163 L 814,190 L 803,214 L 789,246 L 777,238 L 767,204 L 747,189 L 715,228 L 705,207 L 692,189 L 672,186 L 665,188 L 642,208 L 625,214 L 619,215 L 605,188 L 593,167 L 595,163 L 600,149 L 583,149 L 575,143 L 581,136 L 566,144 L 563,149 L 550,136 L 539,125 L 534,124 L 538,129 L 547,136 L 544,144 L 539,137 L 534,134 L 529,129 L 525,127 L 515,130 L 508,133 L 498,144 L 485,150 L 475,143 Z",
    // Sicily
    "M 535,144 L 543,144 L 542,148 L 535,145 Z",
    // Japan
    "M 862,162 L 876,154 L 889,150 L 896,138 L 900,128 L 891,126 L 882,141 L 866,154 Z",
    // Africa
    "M 484,151 L 508,148 L 529,148 L 542,158 L 564,161 L 583,163 L 590,167 L 606,192 L 621,216 L 642,217 L 625,248 L 608,278 L 596,314 L 574,341 L 551,346 L 540,322 L 536,282 L 526,239 L 500,235 L 470,231 L 452,209 L 455,185 L 471,164 Z",
    // Madagascar
    "M 624,284 L 636,280 L 633,314 L 622,312 Z",
    // Australia
    "M 817,311 L 842,292 L 861,283 L 892,286 L 925,328 L 903,356 L 864,344 L 819,344 L 814,326 Z"
  ];

  function SaintMapController(options) {
    this.leafletEl = document.getElementById(options.leafletId);
    this.vectorEl = document.getElementById(options.vectorId);
    this.onPinSelect = options.onPinSelect || function () {};
    this.onModeAutoChange = options.onModeAutoChange || function () {};

    this.hasLeaflet = typeof global.L !== "undefined";
    this.mode = this.hasLeaflet ? "leaflet" : "vector";
    this.pinStyle = options.initialPinStyle || "teardrop";
    this.tileErrors = 0;

    this.leafletMap = null;
    this.refLayer = null;
    this.leafletMarkersLayer = null;
    this.journeyPane = null;
    this.journeySvg = null;
    this.journeyPathEl = null;
    this.leafletMarkerIndex = {};
    this._lastMarkerSetKey = null;
    this._lastStructureKey = null;
    this._prevSelectedId = null;
    this._prevHoveredId = null;
    this._prevFocusedLocId = null;
    this._invalidateTimer = null;
    this._fitTimer = null;
    this._lastFitAt = 0;
    this._animUntil = 0;
    this._animFrame = null;

    // Vector viewport state (in SVG 1000x500 coordinates)
    this.viewBox = { x: 430, y: 70, w: 220, h: 120 };
    this.isDragging = false;
    this.dragStart = null;
    this.lastRenderPayload = null;

    if (this.hasLeaflet) {
      this._initLeaflet();
    }
    this._initVectorMap();
    this._syncContainerVisibility();
  }

  SaintMapController.prototype._initLeaflet = function () {
    var self = this;
    try {
      this.leafletMap = global.L.map(this.leafletEl, {
        center: [41.9, 12.5],
        zoom: 4,
        minZoom: 2,
        maxZoom: 11,
        worldCopyJump: true
      });

      var streetLayer = global.L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
          /* Cap at zoom 11 to avoid anachronistic modern street grids; buffer tiles for smooth arrow-key scrolling */
          maxZoom: 11,
          updateWhenIdle: true,
          updateWhenZooming: false,
          keepBuffer: 4
        }
      );

      this.refLayer = global.L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
        {
          minZoom: 8,
          maxZoom: 11,
          opacity: 0.45,
          updateWhenIdle: true,
          updateWhenZooming: false,
          keepBuffer: 2
        }
      );

      streetLayer.on("tileerror", function () {
        self.tileErrors += 1;
        if (self.tileErrors >= 4 && self.mode === "leaflet") {
          self.setMode("vector");
          self.onModeAutoChange("vector");
        }
      });

      streetLayer.addTo(this.leafletMap);
      this.refLayer.addTo(this.leafletMap);

      /* Render dashed routes in a static screen-space SVG rather than L.polyline so zoom/pan never distorts dash geometry */
      this.journeyPane = this.leafletMap.createPane("journeyPane");
      this.journeyPane.style.zIndex = "450";
      this.journeyPane.style.pointerEvents = "none";
      this.journeyPane.innerHTML =
        '<svg class="leaflet-journey-svg" width="1" height="1">' +
          '<path class="leaflet-journey-path" d="" fill="none" stroke-width="2.2" stroke-dasharray="5, 6" stroke-linecap="round" stroke-linejoin="round" opacity="0.78"/>' +
        '</svg>';
      this.journeySvg = this.journeyPane.querySelector(".leaflet-journey-svg");
      this.journeyPathEl = this.journeyPane.querySelector(".leaflet-journey-path");

      this.leafletMarkersLayer = global.L.layerGroup().addTo(this.leafletMap);

      this.leafletMap.on("move zoom viewreset resize moveend", function () {
        self._syncJourneyOverlay();
      });
      this.leafletMap.on("zoomstart zoomanim", function () {
        self._startJourneyAnimLoop(380);
      });
      this.leafletMap.on("zoomend", function () {
        self._syncMapLabels();
        self._syncJourneyOverlay();
        if (typeof global.requestAnimationFrame === "function") {
          global.requestAnimationFrame(function () { self._syncJourneyOverlay(); });
        }
      });

      this._syncMapLabels();
    } catch (err) {
      this.hasLeaflet = false;
      this.mode = "vector";
    }
  };

  /* Keep Esri city/region labels hidden at overview zooms (<=7) so overview pins stay uncluttered */
  SaintMapController.prototype._syncMapLabels = function () {
    if (!this.leafletMap || !this.refLayer || typeof this.refLayer.setOpacity !== "function") return;
    var z = this.leafletMap.getZoom();
    this.refLayer.setOpacity(z >= 9 ? 0.62 : (z >= 8 ? 0.45 : 0));
  };

  SaintMapController.prototype._initVectorMap = function () {
    var self = this;
    this.vectorEl.innerHTML =
      '<div class="vector-map-wrap">' +
        '<div class="vector-zoom-bar">' +
          '<button type="button" class="vector-zoom-btn" data-zoom="in" title="Zoom in">+</button>' +
          '<button type="button" class="vector-zoom-btn" data-zoom="out" title="Zoom out">−</button>' +
          '<button type="button" class="vector-zoom-btn" data-zoom="fit" title="Fit selected journey">⌖</button>' +
          '<button type="button" class="vector-zoom-btn" data-zoom="world" title="Full world view">○</button>' +
        '</div>' +
        '<svg class="vector-map-svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">' +
          '<defs>' +
            '<pattern id="archival-grid" width="50" height="50" patternUnits="userSpaceOnUse">' +
              '<path d="M 50 0 L 0 0 0 50" fill="none" stroke="var(--map-grid)" stroke-width="0.6"/>' +
            '</pattern>' +
          '</defs>' +
          '<rect x="0" y="0" width="1000" height="500" fill="var(--map-sea)"/>' +
          '<rect x="0" y="0" width="1000" height="500" fill="url(#archival-grid)"/>' +
          '<line x1="0" y1="250" x2="1000" y2="250" stroke="var(--map-equator)" stroke-width="0.7" stroke-dasharray="3,3"/>' +
          '<g class="vector-land"></g>' +
          '<g class="vector-paths"></g>' +
          '<g class="vector-pins"></g>' +
        '</svg>' +
        '<div class="vector-tooltip is-hidden"></div>' +
      '</div>';

    var wrap = this.vectorEl.querySelector(".vector-map-wrap");
    var svg = this.vectorEl.querySelector(".vector-map-svg");
    var landG = this.vectorEl.querySelector(".vector-land");
    this.vectorPathsG = this.vectorEl.querySelector(".vector-paths");
    this.vectorPinsG = this.vectorEl.querySelector(".vector-pins");
    this.vectorSvg = svg;
    this.vectorTooltip = this.vectorEl.querySelector(".vector-tooltip");

    landG.innerHTML = VECTOR_LANDMASSES.map(function (d) {
      return '<path d="' + d + '" fill="var(--map-land)" stroke="var(--map-coast)" stroke-width="0.7" vector-effect="non-scaling-stroke"/>';
    }).join("");

    // Zoom button actions
    wrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".vector-zoom-btn");
      if (!btn) return;
      var action = btn.getAttribute("data-zoom");
      if (action === "in") self._zoomVector(0.72);
      else if (action === "out") self._zoomVector(1.38);
      else if (action === "world") self._setVectorViewBox({ x: 0, y: 0, w: 1000, h: 500 });
      else if (action === "fit" && self.lastRenderPayload) {
        self._fitVectorToSaint(self.lastRenderPayload.selectedSaint);
      }
    });

    // Wheel zoom
    wrap.addEventListener("wheel", function (e) {
      if (self.mode !== "vector") return;
      e.preventDefault();
      var factor = e.deltaY > 0 ? 1.18 : 0.84;
      self._zoomVector(factor);
    }, { passive: false });

    // Drag pan
    svg.addEventListener("mousedown", function (e) {
      if (e.target.closest(".vector-pin")) return;
      self.isDragging = true;
      self.dragStart = { clientX: e.clientX, clientY: e.clientY, vb: Object.assign({}, self.viewBox) };
    });

    global.addEventListener("mousemove", function (e) {
      if (!self.isDragging || !self.dragStart) return;
      var rect = svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dx = ((e.clientX - self.dragStart.clientX) / rect.width) * self.dragStart.vb.w;
      var dy = ((e.clientY - self.dragStart.clientY) / rect.height) * self.dragStart.vb.h;
      self._setVectorViewBox({
        x: Math.max(-80, Math.min(1000 - self.dragStart.vb.w + 80, self.dragStart.vb.x - dx)),
        y: Math.max(-40, Math.min(500 - self.dragStart.vb.h + 40, self.dragStart.vb.y - dy)),
        w: self.dragStart.vb.w,
        h: self.dragStart.vb.h
      });
    });

    global.addEventListener("mouseup", function () {
      self.isDragging = false;
      self.dragStart = null;
    });
  };

  SaintMapController.prototype._setVectorViewBox = function (vb) {
    this.viewBox = vb;
    this.vectorSvg.setAttribute(
      "viewBox",
      vb.x.toFixed(2) + " " + vb.y.toFixed(2) + " " + vb.w.toFixed(2) + " " + vb.h.toFixed(2)
    );
    if (this.lastRenderPayload) {
      this._renderVector(this.lastRenderPayload);
    }
  };

  SaintMapController.prototype._zoomVector = function (factor) {
    var vb = this.viewBox;
    var nw = Math.max(40, Math.min(1000, vb.w * factor));
    var nh = nw * 0.5;
    var cx = vb.x + vb.w / 2;
    var cy = vb.y + vb.h / 2;
    this._setVectorViewBox({
      x: Math.max(-60, Math.min(1000 - nw + 60, cx - nw / 2)),
      y: Math.max(-30, Math.min(500 - nh + 30, cy - nh / 2)),
      w: nw,
      h: nh
    });
  };

  SaintMapController.prototype._fitVectorToSaint = function (saint) {
    if (!saint || !saint.locations || !saint.locations.length) return;
    var pts = saint.locations.map(function (l) { return project(l.lat, l.lng); });
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    pts.forEach(function (p) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    });

    var spanW = Math.max(45, (maxX - minX) * 1.9);
    var spanH = Math.max(24, (maxY - minY) * 2.1);
    // Keep 2:1 aspect ratio
    var w = Math.min(920, Math.max(spanW, spanH * 2));
    var h = w * 0.5;
    var cx = (minX + maxX) / 2;
    var cy = (minY + maxY) / 2;
    this._setVectorViewBox({
      x: Math.max(0, Math.min(1000 - w, cx - w / 2)),
      y: Math.max(0, Math.min(500 - h, cy - h / 2)),
      w: w,
      h: h
    });
  };

  SaintMapController.prototype.setMode = function (nextMode) {
    if (nextMode === "leaflet" && !this.hasLeaflet) {
      nextMode = "vector";
    }
    this.mode = nextMode;
    this._syncContainerVisibility();
    if (this.lastRenderPayload) {
      this.render(this.lastRenderPayload, true);
    }
  };

  SaintMapController.prototype._syncContainerVisibility = function () {
    if (this.mode === "leaflet") {
      this.leafletEl.classList.remove("is-hidden");
      this.vectorEl.classList.add("is-hidden");
      if (this.leafletMap) {
        this.invalidateSize(false);
      }
    } else {
      this.leafletEl.classList.add("is-hidden");
      this.vectorEl.classList.remove("is-hidden");
    }
  };

  SaintMapController.prototype.setPinStyle = function (style) {
    this.pinStyle = style || "teardrop";
    this._lastMarkerSetKey = null;
    this._lastStructureKey = null;
    if (this.lastRenderPayload) {
      this.render(this.lastRenderPayload, true);
    }
  };

  SaintMapController.prototype._startJourneyAnimLoop = function (durationMs) {
    var self = this;
    var now = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
    this._animUntil = Math.max(this._animUntil || 0, now + (durationMs || 350));
    if (this._animFrame) return;

    function tick() {
      self._syncJourneyOverlay();
      var cur = typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
      if (cur < self._animUntil && self.mode === "leaflet") {
        self._animFrame = global.requestAnimationFrame(tick);
      } else {
        self._animFrame = null;
      }
    }

    if (typeof global.requestAnimationFrame === "function") {
      this._animFrame = global.requestAnimationFrame(tick);
    }
  };

  /* Align dashed journey SVG to actual marker DOM rects to prevent stroke drift during rapid zoom/click */
  SaintMapController.prototype._syncJourneyOverlay = function () {
    if (!this.leafletMap || !this.journeySvg || !this.journeyPathEl || !this.journeyPane) return;

    var selected = this.lastRenderPayload && this.lastRenderPayload.selectedSaint;
    if (!selected || !selected.locations || selected.locations.length < 2) {
      this.journeyPathEl.setAttribute("d", "");
      return;
    }

    var hasAnyMarker = selected.locations.some(function (loc) {
      return !!this.leafletMarkerIndex[selected.id + ":" + loc.id];
    }, this);
    if (!hasAnyMarker) {
      this.journeyPathEl.setAttribute("d", "");
      return;
    }

    var cRect = this.leafletEl.getBoundingClientRect();
    var pRect = this.journeyPane.getBoundingClientRect();
    if (!cRect.width || !cRect.height) return;

    this.journeySvg.setAttribute("width", String(Math.round(cRect.width)));
    this.journeySvg.setAttribute("height", String(Math.round(cRect.height)));
    this.journeySvg.style.width = cRect.width + "px";
    this.journeySvg.style.height = cRect.height + "px";
    this.journeySvg.style.transform =
      "translate3d(" + (cRect.left - pRect.left).toFixed(2) + "px, " + (cRect.top - pRect.top).toFixed(2) + "px, 0)";
    this.journeyPathEl.setAttribute("stroke", resolveCssVar("var(--crimson)", "#8B2626"));

    var pts = [];
    for (var i = 0; i < selected.locations.length; i++) {
      var loc = selected.locations[i];
      var entry = this.leafletMarkerIndex[selected.id + ":" + loc.id];
      var mIcon = entry && entry.marker && entry.marker._icon;
      var ratio = (entry && entry.anchorRatio) || [0.5, 0.5];
      var mRect = mIcon ? mIcon.getBoundingClientRect() : null;
      if (mRect && mRect.width > 0 && mRect.height > 0) {
        var ax = (mRect.left - cRect.left) + mRect.width * ratio[0];
        var ay = (mRect.top - cRect.top) + mRect.height * ratio[1];
        pts.push(ax.toFixed(1) + "," + ay.toFixed(1));
      } else {
        var pt = this.leafletMap.latLngToContainerPoint([loc.lat, loc.lng]);
        pts.push(pt.x.toFixed(1) + "," + pt.y.toFixed(1));
      }
    }

    this.journeyPathEl.setAttribute("d", "M " + pts.join(" L "));
  };

  SaintMapController.prototype.invalidateSize = function (immediate) {
    if (this.mode !== "leaflet" || !this.leafletMap) return;
    var self = this;
    clearTimeout(this._invalidateTimer);
    if (immediate) {
      this.leafletMap.invalidateSize({ animate: false });
      this._syncJourneyOverlay();
    } else {
      this._invalidateTimer = setTimeout(function () {
        self.leafletMap.invalidateSize({ animate: false });
        self._syncJourneyOverlay();
      }, 60);
    }
  };

  SaintMapController.prototype.focusLocation = function (saint, locId) {
    if (!saint) return;
    var loc = saint.locations.find(function (l) { return l.id === locId; });
    if (!loc) return;

    if (this.mode === "leaflet" && this.leafletMap) {
      clearTimeout(this._invalidateTimer);
      clearTimeout(this._fitTimer);
      this.leafletMap.stop();
      this.leafletMap.flyTo([loc.lat, loc.lng], 8, { duration: 0.45 });
      this._startJourneyAnimLoop(520);
      var entry = this.leafletMarkerIndex[saint.id + ":" + loc.id];
      if (entry && entry.marker) entry.marker.openPopup();
    } else {
      var pt = project(loc.lat, loc.lng);
      var w = 90;
      var h = 45;
      this._setVectorViewBox({
        x: Math.max(0, Math.min(1000 - w, pt.x - w / 2)),
        y: Math.max(0, Math.min(500 - h, pt.y - h / 2)),
        w: w,
        h: h
      });
    }
  };

  /* Debounce rapid/keyboard navigation (160ms) and disable zoom animation across distant jumps to prevent tile blur */
  SaintMapController.prototype._scheduleFitToSaint = function (selected, renderOpts) {
    var self = this;
    clearTimeout(this._fitTimer);
    if (this.mode !== "leaflet" || !this.leafletMap) return;
    if (!selected || !selected.locations || !selected.locations.length) return;

    var now = Date.now();
    var isRapid = !!(renderOpts && renderOpts.deferFit) || (now - this._lastFitAt < 320);
    this._lastFitAt = now;

    function performFit(useSmoothAnim) {
      if (self.mode !== "leaflet" || !self.leafletMap || self.leafletEl.offsetParent === null) return;
      var bounds = global.L.latLngBounds(
        selected.locations.map(function (l) { return [l.lat, l.lng]; })
      );
      clearTimeout(self._invalidateTimer);
      self.leafletMap.stop();

      var curZoom = self.leafletMap.getZoom();
      var targetZoom = selected.locations.length === 1
        ? 6
        : Math.min(7, self.leafletMap.getBoundsZoom(bounds.pad(0.28), false));
      var curBounds = self.leafletMap.getBounds();
      var nearby = curBounds && curBounds.pad(0.5).intersects(bounds);
      var animateNow = !!useSmoothAnim && Math.abs(targetZoom - curZoom) <= 1 && !!nearby;

      if (selected.locations.length === 1) {
        self.leafletMap.setView(bounds.getCenter(), 6, { animate: animateNow, duration: 0.25 });
      } else {
        self.leafletMap.fitBounds(bounds.pad(0.28), { maxZoom: 7, animate: animateNow, duration: 0.25 });
      }

      if (animateNow) {
        self._startJourneyAnimLoop(300);
      } else {
        self._syncMapLabels();
        self._syncJourneyOverlay();
        if (typeof global.requestAnimationFrame === "function") {
          global.requestAnimationFrame(function () { self._syncJourneyOverlay(); });
        }
      }
    }

    if (isRapid) {
      this._fitTimer = setTimeout(function () {
        self._fitTimer = null;
        performFit(false);
      }, 160);
    } else {
      performFit(true);
    }
  };

  SaintMapController.prototype.render = function (payload, skipAutoFit, renderOpts) {
    var selectionChanged =
      !this.lastRenderPayload ||
      !this.lastRenderPayload.selectedSaint ||
      !payload.selectedSaint ||
      this.lastRenderPayload.selectedSaint.id !== payload.selectedSaint.id;

    if (selectionChanged && this.vectorTooltip) {
      this.vectorTooltip.classList.add("is-hidden");
    }

    this.lastRenderPayload = payload;

    if (this.mode === "leaflet" && this.leafletMap) {
      this._renderLeaflet(payload, selectionChanged && !skipAutoFit, renderOpts);
    } else {
      if (selectionChanged && !skipAutoFit && payload.selectedSaint) {
        this._fitVectorToSaint(payload.selectedSaint);
      } else {
        this._renderVector(payload);
      }
    }
  };

  SaintMapController.prototype._getDisplayPins = function (payload) {
    var selected = payload.selectedSaint;
    var hoveredId = payload.hoveredSaintId;
    var pinMode = payload.mapPinMode || "context";
    var associatedIds = {};
    if (selected && selected.associations) {
      selected.associations.forEach(function (a) {
        associatedIds[a.targetId] = true;
      });
    }

    var pins = [];
    payload.filteredSaints.forEach(function (saint) {
      var isSelected = selected && saint.id === selected.id;
      var isHovered = hoveredId && saint.id === hoveredId;
      var isAssoc = pinMode === "network" && !isSelected && !!associatedIds[saint.id];

      if (pinMode === "solo" && !isSelected && !isHovered) return;
      if (pinMode === "network" && !isSelected && !isAssoc && !isHovered) return;

      var stateClass = isSelected
        ? "is-selected"
        : (isAssoc ? "is-associated" : (isHovered ? "is-hovered" : "is-muted"));

      saint.locations.forEach(function (loc, idx) {
        pins.push({
          saint: saint,
          loc: loc,
          stopIndex: idx + 1,
          isSelected: isSelected,
          isHovered: isHovered,
          isAssoc: isAssoc,
          stateClass: stateClass
        });
      });
    });

    // Ensure selected saint pins render last (on top)
    pins.sort(function (a, b) {
      if (a.isSelected !== b.isSelected) return a.isSelected ? 1 : -1;
      if (a.isAssoc !== b.isAssoc) return a.isAssoc ? 1 : -1;
      if (a.isHovered !== b.isHovered) return a.isHovered ? 1 : -1;
      return 0;
    });
    return pins;
  };

  SaintMapController.prototype._buildPinVisual = function (item, isFocused) {
    var isMuted = item.stateClass === "is-muted";
    var focusCls = isFocused ? " is-focused" : "";
    var spec = getPinSpec(this.pinStyle, isMuted, item.isSelected);
    var icon = global.L.divIcon({
      className: "saint-pin-icon",
      html: createPinSvg(item.loc.type, this.pinStyle, item.stateClass + focusCls, item.stopIndex),
      iconSize: spec.size,
      iconAnchor: spec.anchor,
      popupAnchor: spec.popupAnchor
    });
    var zIndexOffset = item.isSelected ? 500 : (item.isAssoc ? 200 : (item.isHovered ? 120 : 0));
    return { icon: icon, spec: spec, zIndexOffset: zIndexOffset };
  };

  /* In-place marker updates keep popups alive unless we explicitly dismiss popups from the previous saint */
  SaintMapController.prototype._closeStalePopup = function (selId, focusedLocId) {
    if (!this.leafletMap || !this._prevSelectedId || selId === this._prevSelectedId) return;
    if (!focusedLocId) {
      this.leafletMap.closePopup();
      return;
    }
    var targetEntry = this.leafletMarkerIndex[selId + ":" + focusedLocId];
    var openPopup = this.leafletMap._popup;
    if (!openPopup || !targetEntry || openPopup._source !== targetEntry.marker) {
      this.leafletMap.closePopup();
    }
  };

  SaintMapController.prototype._renderLeaflet = function (payload, shouldFit, renderOpts) {
    var self = this;
    var selected = payload.selectedSaint;
    var selId = selected ? selected.id : "";
    var hoveredId = payload.hoveredSaintId || "";
    var focusedLocId = payload.focusedLocId || null;
    var pinMode = payload.mapPinMode || "context";
    var filteredIds = payload.filteredSaints.map(function (s) { return s.id; }).join(",");
    var structureKey = [pinMode, this.pinStyle, filteredIds].join("|");
    var markerSetKey = [selId, pinMode, this.pinStyle, hoveredId, filteredIds].join("|");

    if (markerSetKey === this._lastMarkerSetKey && !shouldFit) {
      Object.keys(this.leafletMarkerIndex).forEach(function (key) {
        var entry = self.leafletMarkerIndex[key];
        var iconEl = entry && entry.marker && entry.marker._icon;
        if (!iconEl) return;
        var glyphEl = iconEl.querySelector(".pin-glyph");
        if (glyphEl) {
          glyphEl.classList.toggle("is-focused", !!focusedLocId && key === selId + ":" + focusedLocId);
        }
      });
      this._prevFocusedLocId = focusedLocId;
      this._syncJourneyOverlay();
      return;
    }

    /* Update affected markers in place in context mode to avoid clearLayers() flicker on arrow-key scrolling */
    if (
      pinMode === "context" &&
      structureKey === this._lastStructureKey &&
      Object.keys(this.leafletMarkerIndex).length > 0
    ) {
      this._closeStalePopup(selId, focusedLocId);

      var affectedIds = {};
      if (this._prevSelectedId) affectedIds[this._prevSelectedId] = true;
      if (selId) affectedIds[selId] = true;
      if (this._prevHoveredId) affectedIds[this._prevHoveredId] = true;
      if (hoveredId) affectedIds[hoveredId] = true;

      Object.keys(this.leafletMarkerIndex).forEach(function (key) {
        var entry = self.leafletMarkerIndex[key];
        var item = entry.item;
        if (!item || !affectedIds[item.saint.id]) return;

        var isSel = !!selId && item.saint.id === selId;
        var isHov = !!hoveredId && item.saint.id === hoveredId;
        var nextItem = {
          saint: item.saint,
          loc: item.loc,
          stopIndex: item.stopIndex,
          isSelected: isSel,
          isHovered: isHov,
          isAssoc: false,
          stateClass: isSel ? "is-selected" : (isHov ? "is-hovered" : "is-muted")
        };
        entry.item = nextItem;

        var isFocused = isSel && !!focusedLocId && focusedLocId === item.loc.id;
        var vis = self._buildPinVisual(nextItem, isFocused);
        entry.anchorRatio = vis.spec.anchorRatio;
        entry.marker.setIcon(vis.icon);
        entry.marker.setZIndexOffset(vis.zIndexOffset);
      });

      this._lastMarkerSetKey = markerSetKey;
      this._prevSelectedId = selId;
      this._prevHoveredId = hoveredId;
      this._prevFocusedLocId = focusedLocId;

      if (shouldFit) {
        this._scheduleFitToSaint(selected, renderOpts);
      }

      this._syncJourneyOverlay();
      if (typeof global.requestAnimationFrame === "function") {
        global.requestAnimationFrame(function () { self._syncJourneyOverlay(); });
      }
      return;
    }

    this._closeStalePopup(selId, focusedLocId);
    this._lastStructureKey = structureKey;
    this._lastMarkerSetKey = markerSetKey;
    this._prevSelectedId = selId;
    this._prevHoveredId = hoveredId;
    this._prevFocusedLocId = focusedLocId;
    this.leafletMarkersLayer.clearLayers();
    this.leafletMarkerIndex = {};

    var pins = this._getDisplayPins(payload);

    pins.forEach(function (item) {
      var isFocused = item.isSelected && !!focusedLocId && focusedLocId === item.loc.id;
      var vis = self._buildPinVisual(item, isFocused);

      var marker = global.L.marker([item.loc.lat, item.loc.lng], {
        icon: vis.icon,
        zIndexOffset: vis.zIndexOffset
      });

      var typeLabel = item.loc.type.charAt(0).toUpperCase() + item.loc.type.slice(1);
      var precLabel = formatPrecisionLabel(item.loc.locationPrecision);
      var histName = item.loc.historicalPlace || item.loc.place;
      var modName = item.loc.modernPlace || item.loc.modernCountry;
      marker.bindPopup(
        '<div style="font-family:var(--font-sans);min-width:210px;max-width:270px;">' +
          '<div style="font-size:10px;text-transform:uppercase;letter-spacing:0.06em;color:' + getPinColor(item.loc.type) + ';font-weight:700;">' +
            escHtml(typeLabel) + ' &bull; ' + escHtml(item.loc.years) + ' &middot; ' + escHtml(precLabel) +
          '</div>' +
          '<div style="font-family:var(--font-serif);font-size:16px;font-weight:700;margin:2px 0;color:var(--ink-primary);">' + escHtml(item.saint.name) + '</div>' +
          '<div style="font-size:12px;font-weight:700;color:var(--ink-primary);line-height:1.3;">' + escHtml(histName) + '</div>' +
          '<div style="font-size:11px;color:var(--ink-secondary);margin-top:2px;line-height:1.3;">' +
            '<span style="font-family:var(--font-mono);font-size:9.5px;text-transform:uppercase;color:var(--ink-muted);">Modern:</span> ' +
            escHtml(modName) +
          '</div>' +
          '<div style="font-size:11.5px;color:var(--ink-secondary);margin-top:5px;padding-top:4px;border-top:1px solid var(--border-hairline);line-height:1.35;">' + escHtml(item.loc.summary) + '</div>' +
        '</div>'
      );

      marker.on("click", function () {
        self.onPinSelect(item.saint.id, item.loc.id);
      });

      marker.addTo(self.leafletMarkersLayer);
      self.leafletMarkerIndex[item.saint.id + ":" + item.loc.id] = {
        marker: marker,
        anchorRatio: vis.spec.anchorRatio,
        item: item
      };
    });

    if (shouldFit) {
      this._scheduleFitToSaint(selected, renderOpts);
    }

    this._syncJourneyOverlay();
    if (typeof global.requestAnimationFrame === "function") {
      global.requestAnimationFrame(function () { self._syncJourneyOverlay(); });
    }
  };

  SaintMapController.prototype._renderVector = function (payload) {
    var self = this;
    var selected = payload.selectedSaint;
    var focusedLocId = payload.focusedLocId;
    var pins = this._getDisplayPins(payload);
    // Keep pins readable at any zoom level by scaling relative to viewBox width
    var unitScale = Math.max(0.18, Math.min(1.6, this.viewBox.w / 240));

    // Path for selected saint
    if (selected && selected.locations && selected.locations.length > 1) {
      var dPts = selected.locations.map(function (l, idx) {
        var p = project(l.lat, l.lng);
        return (idx === 0 ? "M " : "L ") + p.x.toFixed(2) + "," + p.y.toFixed(2);
      }).join(" ");
      this.vectorPathsG.innerHTML =
        '<path d="' + dPts + '" fill="none" stroke="var(--crimson)" stroke-width="' + (1.7 * unitScale).toFixed(2) +
        '" stroke-dasharray="' + (4 * unitScale).toFixed(2) + ',' + (4 * unitScale).toFixed(2) + '" opacity="0.8"/>';
    } else {
      this.vectorPathsG.innerHTML = "";
    }

    var pinMarkup = pins.map(function (item) {
      var p = project(item.loc.lat, item.loc.lng);
      var focusBoost = (item.isSelected && focusedLocId === item.loc.id) ? 1.2 : 1.0;
      var fill = item.stateClass === "is-muted"
        ? "var(--pin-muted)"
        : (item.stateClass === "is-hovered" ? "var(--slate)" : getPinColor(item.loc.type));
      var opacity = item.stateClass === "is-muted"
        ? "0.45"
        : (item.isSelected ? "1" : (item.stateClass === "is-hovered" ? "0.78" : "0.75"));
      var strokeW = (1.1 * unitScale).toFixed(2);
      var shape = "";

      if (item.stateClass === "is-muted") {
        shape = '<circle cx="0" cy="0" r="' + (2.5 * unitScale).toFixed(2) + '" fill="var(--pin-muted)" stroke="var(--pin-stroke)" stroke-width="' + (0.8 * unitScale).toFixed(2) + '"/>';
      } else if (self.pinStyle === "teardrop") {
        var k = 0.62 * unitScale * focusBoost;
        var micro = "";
        if (item.loc.type === "birth") {
          micro = '<circle cx="0" cy="' + (-17 * k).toFixed(2) + '" r="' + (2.5 * k).toFixed(2) + '" fill="' + fill + '"/>';
        } else if (item.loc.type === "ministry") {
          micro = '<polygon points="0,' + (-20.6 * k).toFixed(2) + ' ' + (3.6 * k).toFixed(2) + ',' + (-17 * k).toFixed(2) + ' 0,' + (-13.4 * k).toFixed(2) + ' ' + (-3.6 * k).toFixed(2) + ',' + (-17 * k).toFixed(2) + '" fill="' + fill + '"/>';
        } else if (item.loc.type === "death") {
          micro = '<path d="M0,' + (-20.4 * k).toFixed(2) + ' V' + (-13.6 * k).toFixed(2) + ' M' + (-3.4 * k).toFixed(2) + ',' + (-17 * k).toFixed(2) + ' H' + (3.4 * k).toFixed(2) + '" stroke="' + fill + '" stroke-width="' + (2 * k).toFixed(2) + '" stroke-linecap="round"/>';
        } else {
          micro = '<polygon points="0,' + (-20.9 * k).toFixed(2) + ' ' + (1.1 * k).toFixed(2) + ',' + (-18.1 * k).toFixed(2) + ' ' + (3.9 * k).toFixed(2) + ',' + (-17 * k).toFixed(2) + ' ' + (1.1 * k).toFixed(2) + ',' + (-15.9 * k).toFixed(2) + ' 0,' + (-13.1 * k).toFixed(2) + ' ' + (-1.1 * k).toFixed(2) + ',' + (-15.9 * k).toFixed(2) + ' ' + (-3.9 * k).toFixed(2) + ',' + (-17 * k).toFixed(2) + ' ' + (-1.1 * k).toFixed(2) + ',' + (-18.1 * k).toFixed(2) + '" fill="' + fill + '"/>';
        }
        shape =
          '<path d="M 0,0 C ' + (-4.5 * k).toFixed(2) + ',' + (-6.5 * k).toFixed(2) + ' ' + (-9 * k).toFixed(2) + ',' + (-11.5 * k).toFixed(2) + ' ' + (-9 * k).toFixed(2) + ',' + (-17 * k).toFixed(2) +
          ' A ' + (9 * k).toFixed(2) + ',' + (9 * k).toFixed(2) + ' 0 1,1 ' + (9 * k).toFixed(2) + ',' + (-17 * k).toFixed(2) +
          ' C ' + (9 * k).toFixed(2) + ',' + (-11.5 * k).toFixed(2) + ' ' + (4.5 * k).toFixed(2) + ',' + (-6.5 * k).toFixed(2) + ' 0,0 Z" fill="' + fill + '" stroke="var(--pin-stroke)" stroke-width="' + strokeW + '"/>' +
          '<circle cx="0" cy="' + (-17 * k).toFixed(2) + '" r="' + (5.2 * k).toFixed(2) + '" fill="var(--pin-stroke)"/>' +
          micro;
      } else if (self.pinStyle === "minimal") {
        var mr = 3.8 * unitScale * focusBoost;
        shape =
          '<circle cx="0" cy="0" r="' + mr.toFixed(2) + '" fill="' + fill + '" stroke="var(--pin-stroke)" stroke-width="' + (1.4 * unitScale).toFixed(2) + '"/>' +
          '<circle cx="0" cy="0" r="' + (1.1 * unitScale * focusBoost).toFixed(2) + '" fill="var(--pin-stroke)"/>';
      } else if (self.pinStyle === "numbered") {
        var nr = 5.2 * unitScale * focusBoost;
        shape =
          '<circle cx="0" cy="0" r="' + nr.toFixed(2) + '" fill="' + fill + '" stroke="var(--pin-stroke)" stroke-width="' + strokeW + '"/>' +
          '<text x="0" y="' + (2.1 * unitScale * focusBoost).toFixed(2) + '" text-anchor="middle" font-family="JetBrains Mono,Inter,sans-serif" font-size="' + (6.1 * unitScale * focusBoost).toFixed(2) + '" font-weight="700" fill="var(--pin-stroke)">' + escHtml(String(item.stopIndex)) + '</text>';
      } else {
        // medallion
        var r = 5.0 * unitScale * focusBoost;
        var inner = "";
        if (item.loc.type === "birth") {
          inner = '<circle cx="0" cy="0" r="' + (1.7 * unitScale * focusBoost).toFixed(2) + '" fill="var(--pin-stroke)"/>';
        } else if (item.loc.type === "ministry") {
          var d = (2.4 * unitScale * focusBoost).toFixed(2);
          inner = '<polygon points="0,-' + d + ' ' + d + ',0 0,' + d + ' -' + d + ',0" fill="var(--pin-stroke)"/>';
        } else if (item.loc.type === "death") {
          var arm = (2.2 * unitScale * focusBoost).toFixed(2);
          inner = '<path d="M0,-' + arm + ' V' + arm + ' M-' + arm + ',0 H' + arm + '" stroke="var(--pin-stroke)" stroke-width="' + (1.25 * unitScale).toFixed(2) + '" stroke-linecap="round"/>';
        } else {
          var sr = 2.7 * unitScale * focusBoost;
          var ir = sr * 0.38;
          inner = '<polygon points="0,-' + sr.toFixed(2) + ' ' + ir.toFixed(2) + ',-' + ir.toFixed(2) + ' ' + sr.toFixed(2) + ',0 ' + ir.toFixed(2) + ',' + ir.toFixed(2) + ' 0,' + sr.toFixed(2) + ' -' + ir.toFixed(2) + ',' + ir.toFixed(2) + ' -' + sr.toFixed(2) + ',0 -' + ir.toFixed(2) + ',-' + ir.toFixed(2) + '" fill="var(--pin-stroke)"/>';
        }
        shape = '<circle cx="0" cy="0" r="' + r.toFixed(2) + '" fill="' + fill + '" stroke="var(--pin-stroke)" stroke-width="' + strokeW + '"/>' + inner;
      }

      return '<g class="vector-pin" data-saint-id="' + item.saint.id + '" data-loc-id="' + item.loc.id + '" ' +
             'transform="translate(' + p.x.toFixed(2) + ',' + p.y.toFixed(2) + ')" opacity="' + opacity + '" style="cursor:pointer;">' +
               shape +
             '</g>';
    }).join("");

    this.vectorPinsG.innerHTML = pinMarkup;

    // Bind hover tooltips and click handlers on vector pins
    var pinNodes = this.vectorPinsG.querySelectorAll(".vector-pin");
    Array.prototype.forEach.call(pinNodes, function (node) {
      node.addEventListener("mouseenter", function (e) {
        var sId = node.getAttribute("data-saint-id");
        var lId = node.getAttribute("data-loc-id");
        var match = pins.find(function (p) { return p.saint.id === sId && p.loc.id === lId; });
        if (!match) return;
        var histName = match.loc.historicalPlace || match.loc.place;
        var modName = match.loc.modernPlace || match.loc.modernCountry;
        self.vectorTooltip.innerHTML =
          '<strong>' + escHtml(match.saint.name) + '</strong> <span style="opacity:0.75;font-size:10px;">(' + escHtml(match.loc.years) + ')</span><br>' +
          '<span style="color:var(--tooltip-accent);font-weight:700;">' + escHtml(match.loc.type.toUpperCase()) + ':</span> ' + escHtml(histName) + '<br>' +
          '<span style="color:var(--tooltip-subaccent);font-size:10.5px;">Modern: ' + escHtml(modName) + '</span>';
        self.vectorTooltip.classList.remove("is-hidden");
        var rect = self.vectorEl.getBoundingClientRect();
        self.vectorTooltip.style.left = Math.min(rect.width - 210, Math.max(8, e.clientX - rect.left + 12)) + "px";
        self.vectorTooltip.style.top = Math.max(8, e.clientY - rect.top - 14) + "px";
      });
      node.addEventListener("mouseleave", function () {
        self.vectorTooltip.classList.add("is-hidden");
      });
      node.addEventListener("click", function (e) {
        e.stopPropagation();
        var sId = node.getAttribute("data-saint-id");
        var lId = node.getAttribute("data-loc-id");
        self.onPinSelect(sId, lId);
      });
    });
  };

  SaintMapController.prototype.refreshTheme = function () {
    if (this.lastRenderPayload) {
      this.render(this.lastRenderPayload, true);
    }
  };

  global.SaintMapController = SaintMapController;
})(window);
