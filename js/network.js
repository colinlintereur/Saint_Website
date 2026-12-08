/**
 * Sanctorum Lineage Network Controller
 * Scalable chronological saint-association graph (1-Hop Ego, 2-Hop Lineage, All Filtered Cap 50)
 */
(function (global) {
  "use strict";

  var CANVAS_W = 1140;
  var CANVAS_H = 400;
  /* Scale factor applied inversely in _renderScene so node pills maintain constant readable screen size across zooms */
  var UI_SCALE = 1.24;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isDoctor(saint) {
    return saint.ecclesialTitles && saint.ecclesialTitles.some(function (t) {
      return t.toLowerCase().indexOf("doctor of the church") !== -1;
    });
  }

  function shortDisplayName(name) {
    return String(name || "")
      .replace(" the Apostle", "")
      .replace(" of Rome", "")
      .replace(" of Myra", "")
      .replace(" of Milan", "")
      .replace(" of Hippo", "")
      .replace(" of Nursia", "")
      .replace(" of Bingen", "")
      .replace(" of Assisi", "")
      .replace(" of Padua", "")
      .replace(" of Siena", "")
      .replace(" of Loyola", "")
      .replace(" of the Cross", "")
      .replace(" of Lima", "")
      .replace(" of Lisieux", "")
      .replace(" of Ávila", "");
  }

  function ordinalCentury(c) {
    var mod100 = c % 100;
    if (mod100 >= 11 && mod100 <= 13) return c + "th c.";
    if (c % 10 === 1) return c + "st c.";
    if (c % 10 === 2) return c + "nd c.";
    if (c % 10 === 3) return c + "rd c.";
    return c + "th c.";
  }

  function getCenturySpan(saint) {
    var m = String(saint.eraLabel || "").match(/(\d+)(?:st|nd|rd|th)[–-](\d+)/);
    if (m) {
      var c1 = Number(m[1]);
      var c2 = Number(m[2]);
      if (c2 > c1) return [c1, c2];
    }
    return [saint.century || 1];
  }

  function getNodeSubtitle(saint) {
    var orderCode = saint.religiousOrder ? saint.religiousOrder.code : "";
    if (saint.status === "Blessed") {
      return orderCode ? "Blessed · " + orderCode : "Blessed";
    }
    return orderCode || saint.status || "Saint";
  }

  /* Measure actual rendered label widths so long saint names expand pills cleanly instead of overflowing */
  var _measureCtx = null;
  function measureTextW(str, fontSpec, minCharW) {
    var text = String(str || "");
    var fallback = text.length * minCharW;
    try {
      if (!_measureCtx) {
        var c = document.createElement("canvas");
        _measureCtx = c.getContext("2d");
      }
      if (_measureCtx) {
        _measureCtx.font = fontSpec;
        return Math.max(fallback, _measureCtx.measureText(text).width);
      }
    } catch (e) {}
    return fallback;
  }

  function cubicBezierPoint(p0, p1, p2, p3, t) {
    var u = 1 - t;
    var tt = t * t;
    var uu = u * u;
    var uuu = uu * u;
    var ttt = tt * t;
    return {
      x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
      y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y
    };
  }

  function boxesOverlap(a, b, pad) {
    pad = pad || 4;
    return !(
      a.x2 + pad < b.x1 ||
      a.x1 - pad > b.x2 ||
      a.y2 + pad < b.y1 ||
      a.y1 - pad > b.y2
    );
  }

  function SaintNetworkController(options) {
    this.container = document.getElementById(options.containerId);
    this.allSaints = options.allSaints || [];
    this.onNodeSelect = options.onNodeSelect || function () {};
    this.saintMap = {};
    this.adj = {};
    this.edges = [];
    this.edgeByKey = {};
    this.viewBox = { x: 0, y: 0, w: CANVAS_W, h: CANVAS_H };
    this.isDragging = false;
    this.dragStart = null;
    this.lastPayload = null;
    this._layout = null;

    this._buildGraphIndex();
    this._initDom();

    var self = this;
    /* Re-measure text and redraw once web fonts finish loading so pill widths match final glyph metrics */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (self.lastPayload) self.render(self.lastPayload);
      });
    }
  }

  SaintNetworkController.prototype._buildGraphIndex = function () {
    var self = this;
    var edgeByKey = {};

    this.allSaints.forEach(function (s) {
      self.saintMap[s.id] = s;
      self.adj[s.id] = [];
    });

    this.allSaints.forEach(function (s) {
      (s.associations || []).forEach(function (assoc) {
        if (!self.saintMap[assoc.targetId]) return;
        var a = s.id;
        var b = assoc.targetId;
        var key = a < b ? a + "::" + b : b + "::" + a;
        if (!edgeByKey[key]) {
          edgeByKey[key] = {
            key: key,
            a: a,
            b: b,
            relations: []
          };
          self.adj[a].push(b);
          self.adj[b].push(a);
        }
        edgeByKey[key].relations.push({
          fromId: a,
          toId: b,
          relationType: assoc.relationType,
          note: assoc.note
        });
      });
    });

    this.edgeByKey = edgeByKey;
    this.edges = Object.keys(edgeByKey).map(function (k) {
      return edgeByKey[k];
    });
  };

  SaintNetworkController.prototype.getDirectCount = function (saintId) {
    return (this.adj[saintId] || []).length;
  };

  SaintNetworkController.prototype._initDom = function () {
    var self = this;
    this.container.innerHTML =
      '<div class="network-wrap">' +
        '<div class="vector-zoom-bar">' +
          '<button type="button" class="vector-zoom-btn" data-net-zoom="in" title="Zoom in">+</button>' +
          '<button type="button" class="vector-zoom-btn" data-net-zoom="out" title="Zoom out">−</button>' +
          '<button type="button" class="vector-zoom-btn" data-net-zoom="reset" title="Reset view">○</button>' +
        '</div>' +
        '<div class="network-scope-pill" id="network-scope-pill"></div>' +
        '<svg class="network-svg" viewBox="0 0 ' + CANVAS_W + ' ' + CANVAS_H + '" preserveAspectRatio="xMidYMid meet">' +
          '<g class="net-guides"></g>' +
          '<g class="net-edges"></g>' +
          '<g class="net-nodes"></g>' +
          '<g class="net-labels"></g>' +
        '</svg>' +
        '<div class="vector-tooltip is-hidden"></div>' +
      '</div>';

    this.wrap = this.container.querySelector(".network-wrap");
    this.svg = this.container.querySelector(".network-svg");
    this.guidesG = this.container.querySelector(".net-guides");
    this.edgesG = this.container.querySelector(".net-edges");
    this.nodesG = this.container.querySelector(".net-nodes");
    this.labelsG = this.container.querySelector(".net-labels");
    this.scopePill = this.container.querySelector("#network-scope-pill");
    this.tooltip = this.container.querySelector(".vector-tooltip");

    this.wrap.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-net-zoom]");
      if (!btn) return;
      var action = btn.getAttribute("data-net-zoom");
      if (action === "in") self._zoomAt(0.78);
      else if (action === "out") self._zoomAt(1.26);
      else self._setViewBox({ x: 0, y: 0, w: CANVAS_W, h: CANVAS_H });
    });

    this.wrap.addEventListener("wheel", function (e) {
      e.preventDefault();
      self.tooltip.classList.add("is-hidden");
      self._zoomAt(e.deltaY > 0 ? 1.15 : 0.86, e.clientX, e.clientY);
    }, { passive: false });

    this.svg.addEventListener("mousedown", function (e) {
      if (e.target.closest(".net-node")) return;
      self.isDragging = true;
      self.dragStart = { clientX: e.clientX, clientY: e.clientY, vb: Object.assign({}, self.viewBox) };
    });

    global.addEventListener("mousemove", function (e) {
      if (!self.isDragging || !self.dragStart) return;
      var rect = self.svg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var scale = Math.min(rect.width / self.dragStart.vb.w, rect.height / self.dragStart.vb.h);
      if (!scale) return;
      var dx = (e.clientX - self.dragStart.clientX) / scale;
      var dy = (e.clientY - self.dragStart.clientY) / scale;
      self._setViewBox({
        x: Math.max(-260, Math.min(CANVAS_W - self.dragStart.vb.w + 260, self.dragStart.vb.x - dx)),
        y: Math.max(-120, Math.min(CANVAS_H - self.dragStart.vb.h + 120, self.dragStart.vb.y - dy)),
        w: self.dragStart.vb.w,
        h: self.dragStart.vb.h
      });
    });

    global.addEventListener("mouseup", function () {
      self.isDragging = false;
      self.dragStart = null;
    });

    // Event delegation for nodes so zoom/pan re-renders stay 60fps without re-binding listeners
    this.nodesG.addEventListener("mouseover", function (e) {
      var el = e.target.closest(".net-node");
      if (!el) return;
      if (e.relatedTarget && el.contains(e.relatedTarget)) return;
      var sid = el.getAttribute("data-net-saint");
      var saint = self.saintMap[sid];
      if (!saint) return;

      var payload = self.lastPayload || {};
      var selected = payload.selectedSaint;
      var hops = (self._layout && self._layout.hops) || {};

      Array.prototype.forEach.call(self.edgesG.querySelectorAll(".net-edge"), function (path) {
        var hit = path.getAttribute("data-edge-a") === sid || path.getAttribute("data-edge-b") === sid;
        path.setAttribute("opacity", hit ? "1" : "0.22");
      });

      var relInfo = "";
      if (selected && sid !== selected.id) {
        var eKey = selected.id < sid ? selected.id + "::" + sid : sid + "::" + selected.id;
        var eObj = self.edgeByKey[eKey];
        if (eObj && eObj.relations.length) {
          var rel = eObj.relations.find(function (r) { return r.fromId === selected.id; }) || eObj.relations[0];
          relInfo = '<div style="margin-top:4px;color:var(--tooltip-accent);">' + esc(rel.relationType) + '</div>' +
                    '<div style="font-size:10.5px;opacity:0.9;">' + esc(rel.note) + '</div>';
        } else if (hops[sid] === 2) {
          relInfo = '<div style="margin-top:4px;color:var(--tooltip-subaccent);">2-hop lineage connection</div>';
        }
      }

      self.tooltip.innerHTML =
        '<strong>' + esc(saint.name) + '</strong> (' + esc(saint.eraLabel) + ')' +
        '<div style="font-size:10.5px;opacity:0.85;">' + esc(saint.dates.birth.display) + ' – ' + esc(saint.dates.death.display) + '</div>' +
        relInfo;
      self.tooltip.classList.remove("is-hidden");
      var rect = self.container.getBoundingClientRect();
      self.tooltip.style.left = Math.min(rect.width - 235, Math.max(8, e.clientX - rect.left + 12)) + "px";
      self.tooltip.style.top = Math.max(8, e.clientY - rect.top - 14) + "px";
    });

    this.nodesG.addEventListener("mouseout", function (e) {
      var el = e.target.closest(".net-node");
      if (!el) return;
      if (e.relatedTarget && el.contains(e.relatedTarget)) return;
      self.tooltip.classList.add("is-hidden");
      var selected = self.lastPayload && self.lastPayload.selectedSaint;
      Array.prototype.forEach.call(self.edgesG.querySelectorAll(".net-edge"), function (path) {
        var touchesSel = selected && (path.getAttribute("data-edge-a") === selected.id || path.getAttribute("data-edge-b") === selected.id);
        path.setAttribute("opacity", touchesSel ? "0.88" : "0.55");
      });
    });

    this.nodesG.addEventListener("click", function (e) {
      var el = e.target.closest(".net-node");
      if (!el) return;
      e.stopPropagation();
      self.onNodeSelect(el.getAttribute("data-net-saint"));
    });
  };

  SaintNetworkController.prototype._setViewBox = function (vb, skipSceneRender) {
    this.viewBox = vb;
    this.svg.setAttribute("viewBox", vb.x.toFixed(1) + " " + vb.y.toFixed(1) + " " + vb.w.toFixed(1) + " " + vb.h.toFixed(1));
    if (!skipSceneRender && this._layout) {
      this._renderScene();
    }
  };

  SaintNetworkController.prototype._zoomAt = function (factor, clientX, clientY) {
    var vb = this.viewBox;
    var nw = Math.max(200, Math.min(1600, vb.w * factor));
    var nh = nw * (CANVAS_H / CANVAS_W);

    var fx = 0.5;
    var fy = 0.5;
    if (typeof clientX === "number" && typeof clientY === "number") {
      var rect = this.svg.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        var scale = Math.min(rect.width / vb.w, rect.height / vb.h);
        var drawnW = vb.w * scale;
        var drawnH = vb.h * scale;
        var offsetX = rect.left + (rect.width - drawnW) / 2;
        var offsetY = rect.top + (rect.height - drawnH) / 2;
        if (drawnW > 0 && drawnH > 0) {
          fx = (clientX - offsetX) / drawnW;
          fy = (clientY - offsetY) / drawnH;
        }
      }
    }

    var anchorSvgX = vb.x + fx * vb.w;
    var anchorSvgY = vb.y + fy * vb.h;
    var nx = Math.max(-260, Math.min(CANVAS_W - nw + 260, anchorSvgX - fx * nw));
    var ny = Math.max(-120, Math.min(CANVAS_H - nh + 120, anchorSvgY - fy * nh));

    this._setViewBox({ x: nx, y: ny, w: nw, h: nh });
  };

  SaintNetworkController.prototype._computeSubgraph = function (payload) {
    var selected = payload.selectedSaint;
    var scope = payload.scope || "ego2";
    var filtered = payload.filteredSaints || this.allSaints;
    var nodeIds = {};
    var hops = {};
    var cappedNote = "";

    if (scope === "all") {
      var list = filtered.slice(0, 50);
      if (filtered.length > 50) {
        cappedNote = " (capped at 50 of " + filtered.length + ")";
      }
      list.forEach(function (s) {
        nodeIds[s.id] = true;
        hops[s.id] = selected && s.id === selected.id ? 0 : 1;
      });
      if (selected && !nodeIds[selected.id]) {
        nodeIds[selected.id] = true;
        hops[selected.id] = 0;
      }
    } else if (selected) {
      var maxDepth = scope === "ego1" ? 1 : 2;
      var queue = [{ id: selected.id, depth: 0 }];
      nodeIds[selected.id] = true;
      hops[selected.id] = 0;

      while (queue.length) {
        var cur = queue.shift();
        if (cur.depth >= maxDepth) continue;
        var neighbors = this.adj[cur.id] || [];
        for (var i = 0; i < neighbors.length; i++) {
          var nid = neighbors[i];
          if (!nodeIds[nid]) {
            nodeIds[nid] = true;
            hops[nid] = cur.depth + 1;
            queue.push({ id: nid, depth: cur.depth + 1 });
          }
        }
      }
    }

    var self = this;
    var nodes = Object.keys(nodeIds).map(function (id) {
      return self.saintMap[id];
    }).filter(Boolean);

    var visibleEdges = this.edges.filter(function (edge) {
      return nodeIds[edge.a] && nodeIds[edge.b];
    });

    return { nodes: nodes, edges: visibleEdges, hops: hops, cappedNote: cappedNote };
  };

  SaintNetworkController.prototype.render = function (payload) {
    if (!payload) return;
    this.tooltip.classList.add("is-hidden");

    var selectionChanged =
      !this.lastPayload ||
      !this.lastPayload.selectedSaint ||
      !payload.selectedSaint ||
      this.lastPayload.selectedSaint.id !== payload.selectedSaint.id ||
      this.lastPayload.scope !== payload.scope;

    this.lastPayload = payload;
    if (selectionChanged) {
      this._setViewBox({ x: 0, y: 0, w: CANVAS_W, h: CANVAS_H }, true);
    }

    var selected = payload.selectedSaint;
    var sub = this._computeSubgraph(payload);
    var nodes = sub.nodes;
    var edges = sub.edges;
    var hops = sub.hops;

    this.scopePill.textContent =
      nodes.length + " saints · " + edges.length + " links" + sub.cappedNote;

    if (!nodes.length) {
      this._layout = null;
      this.guidesG.innerHTML = "";
      this.edgesG.innerHTML = "";
      this.nodesG.innerHTML =
        '<text x="' + (CANVAS_W / 2) + '" y="200" text-anchor="middle" fill="var(--ink-secondary)" font-size="13">No saints to visualize.</text>';
      this.labelsG.innerHTML = "";
      return;
    }

    // Collect every century covered by visible saints (including both halves of multi-century spans)
    var centurySet = {};
    var spanById = {};
    nodes.forEach(function (s) {
      var span = getCenturySpan(s);
      spanById[s.id] = span;
      span.forEach(function (c) {
        centurySet[c] = true;
      });
    });

    var centuries = Object.keys(centurySet).map(Number).sort(function (a, b) { return a - b; });
    var colCount = centuries.length;
    var bandW, startX;
    if (colCount === 1) {
      bandW = 240;
      startX = CANVAS_W / 2 - 120;
    } else if (colCount === 2) {
      bandW = 320;
      startX = CANVAS_W / 2 - 320;
    } else {
      var marginLeft = 58;
      var marginRight = 44;
      bandW = (CANVAS_W - marginLeft - marginRight) / colCount;
      startX = marginLeft;
    }

    /* Option 1 layout: century header pills center in bands, vertical dashed boundaries mark century ends, and multi-century saints straddle the boundary */
    var colX = {};
    centuries.forEach(function (c, idx) {
      colX[c] = startX + (idx + 0.5) * bandW;
    });

    var boundaries = [];
    for (var bi = 0; bi <= colCount; bi++) {
      boundaries.push({
        x: startX + bi * bandW,
        isGap: bi > 0 && bi < colCount && centuries[bi] > centuries[bi - 1] + 1
      });
    }

    // Group saints by horizontal slot (band center for single-century, shared boundary for multi-century)
    var slotBuckets = {};
    var slotXMap = {};
    var slotKeyById = {};
    var pillMeta = {};

    nodes.forEach(function (s) {
      var span = spanById[s.id] || [s.century || 1];
      var isMulti = span.length === 2 && colX[span[0]] !== undefined && colX[span[1]] !== undefined;
      var slotKey = isMulti ? ("b:" + span[0] + "-" + span[1]) : ("c:" + span[0]);
      var slotX = isMulti ? ((colX[span[0]] + colX[span[1]]) / 2) : colX[span[0]];

      slotKeyById[s.id] = slotKey;
      slotXMap[slotKey] = slotX;
      if (!slotBuckets[slotKey]) slotBuckets[slotKey] = [];
      slotBuckets[slotKey].push(s);

      var short = shortDisplayName(s.name);
      var subMeta = getNodeSubtitle(s);
      var titleW = measureTextW(short, "700 12.5px 'Cormorant Garamond', Georgia, serif", 6.4);
      var subW = measureTextW(subMeta, "600 8.5px 'JetBrains Mono', ui-monospace, monospace", 5.5);
      var pillW = Math.ceil(Math.max(90, titleW + 28, subW + 28));
      pillMeta[s.id] = {
        short: short,
        subMeta: subMeta,
        isMulti: isMulti,
        pillW: pillW,
        pillH: 30
      };
    });

    // Sort saints chronologically within each slot (placing selected saint near the middle)
    var slotKeys = Object.keys(slotBuckets).sort(function (a, b) {
      return slotXMap[a] - slotXMap[b];
    });
    var groups = {};
    slotKeys.forEach(function (sk) {
      var others = slotBuckets[sk].filter(function (s) {
        return !selected || s.id !== selected.id;
      }).sort(function (a, b) {
        return a.dates.birth.sortYear - b.dates.birth.sortYear;
      });
      var group = others.slice();
      if (selected && slotKeyById[selected.id] === sk) {
        var midIdx = Math.floor(group.length / 2);
        group.splice(midIdx, 0, selected);
      }
      groups[sk] = group;
    });

    // Collision-free lane placement: selected slot -> multi-node slots -> single-node slots
    var orderedSlots = [];
    var selSlotKey = selected ? slotKeyById[selected.id] : null;
    if (selSlotKey && groups[selSlotKey]) orderedSlots.push(selSlotKey);
    slotKeys.forEach(function (sk) {
      if (orderedSlots.indexOf(sk) === -1 && groups[sk].length >= 2) orderedSlots.push(sk);
    });
    slotKeys.forEach(function (sk) {
      if (orderedSlots.indexOf(sk) === -1) orderedSlots.push(sk);
    });

    var yTop = 84;
    var yBottom = CANVAS_H - 46;
    var laneCandidates = [205, 134, 282, 84, 352, 168, 246, 108, 316, 150, 264, 96, 334];
    var placedNodeBoxes = [];
    var pos = {};

    function computeOverlapArea(a, b) {
      var ix = Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1));
      var iy = Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
      return ix * iy;
    }

    function pickBestY(x, hw, hh, pad) {
      var bestY = laneCandidates[0];
      var bestOverlap = Infinity;
      for (var li = 0; li < laneCandidates.length; li++) {
        var cy = laneCandidates[li];
        var candBox = { x1: x - hw, y1: cy - hh, x2: x + hw, y2: cy + hh };
        var hasCollision = placedNodeBoxes.some(function (b) { return boxesOverlap(candBox, b, pad); });
        if (!hasCollision) {
          return cy;
        }
        var totalArea = 0;
        for (var bi = 0; bi < placedNodeBoxes.length; bi++) {
          totalArea += computeOverlapArea(candBox, placedNodeBoxes[bi]);
        }
        if (totalArea < bestOverlap) {
          bestOverlap = totalArea;
          bestY = cy;
        }
      }
      return bestY;
    }

    orderedSlots.forEach(function (sk) {
      var group = groups[sk];
      var x = slotXMap[sk];
      if (group.length >= 2) {
        var symmetricOk = sk === selSlotKey || group.every(function (s, idx) {
          var meta = pillMeta[s.id];
          var y = yTop + (idx / (group.length - 1)) * (yBottom - yTop);
          var hw = (meta.pillW * UI_SCALE) / 2;
          var hh = (meta.pillH * UI_SCALE) / 2;
          var cand = { x1: x - hw, y1: y - hh, x2: x + hw, y2: y + hh };
          return !placedNodeBoxes.some(function (b) { return boxesOverlap(cand, b, 6); });
        });

        group.forEach(function (s, idx) {
          var meta = pillMeta[s.id];
          var hw = (meta.pillW * UI_SCALE) / 2;
          var hh = (meta.pillH * UI_SCALE) / 2;
          var y = symmetricOk
            ? yTop + (idx / (group.length - 1)) * (yBottom - yTop)
            : pickBestY(x, hw, hh, 6);
          pos[s.id] = {
            x: x,
            y: y,
            saint: s,
            short: meta.short,
            subMeta: meta.subMeta,
            isMulti: meta.isMulti,
            pillW: meta.pillW,
            pillH: meta.pillH
          };
          placedNodeBoxes.push({ x1: x - hw, y1: y - hh, x2: x + hw, y2: y + hh });
        });
      } else if (group.length === 1) {
        var s = group[0];
        var meta = pillMeta[s.id];
        var hw = (meta.pillW * UI_SCALE) / 2;
        var hh = (meta.pillH * UI_SCALE) / 2;
        var chosenY = (selected && s.id === selected.id) ? 205 : pickBestY(x, hw, hh, 6);

        pos[s.id] = {
          x: x,
          y: chosenY,
          saint: s,
          short: meta.short,
          subMeta: meta.subMeta,
          isMulti: meta.isMulti,
          pillW: meta.pillW,
          pillH: meta.pillH
        };
        placedNodeBoxes.push({ x1: x - hw, y1: chosenY - hh, x2: x + hw, y2: chosenY + hh });
      }
    });

    this._layout = {
      selected: selected,
      nodes: nodes,
      edges: edges,
      hops: hops,
      centuries: centuries,
      colX: colX,
      boundaries: boundaries,
      pos: pos
    };

    this._renderScene();
  };

  SaintNetworkController.prototype._renderScene = function () {
    if (!this._layout) return;
    var selected = this._layout.selected;
    var nodes = this._layout.nodes;
    var edges = this._layout.edges;
    var centuries = this._layout.centuries;
    var colX = this._layout.colX;
    var boundaries = this._layout.boundaries || [];
    var pos = this._layout.pos;

    var vb = this.viewBox;
    /* Multiply by viewBox/canvas ratio so translated+scaled SVG groups stay constant screen size on zoom/pan */
    var k = (vb.w / CANVAS_W) * UI_SCALE;
    var ks = k.toFixed(4);

    var guideTop = (vb.y + 8 * k).toFixed(1);
    var guideBottom = (vb.y + vb.h - 12 * k).toFixed(1);
    var headerY = (vb.y + 18 * k).toFixed(1);

    // Century-end boundary lines + centered century header pills
    var boundaryMarkup = boundaries.map(function (b) {
      if (b.isGap) {
        var xL = (b.x - 2.2 * k).toFixed(1);
        var xR = (b.x + 2.2 * k).toFixed(1);
        return '<line x1="' + xL + '" y1="' + guideTop + '" x2="' + xL + '" y2="' + guideBottom + '" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="2,4" opacity="0.62" vector-effect="non-scaling-stroke"/>' +
               '<line x1="' + xR + '" y1="' + guideTop + '" x2="' + xR + '" y2="' + guideBottom + '" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="2,4" opacity="0.62" vector-effect="non-scaling-stroke"/>';
      }
      var bx = b.x.toFixed(1);
      return '<line x1="' + bx + '" y1="' + guideTop + '" x2="' + bx + '" y2="' + guideBottom + '" stroke="var(--border-hairline)" stroke-width="1" stroke-dasharray="3,4" vector-effect="non-scaling-stroke"/>';
    }).join("");

    var headerMarkup = centuries.map(function (c) {
      var x = colX[c].toFixed(1);
      return '<g transform="translate(' + x + ',' + headerY + ') scale(' + ks + ')">' +
               '<rect x="-24" y="-8.5" width="48" height="17" rx="8.5" fill="var(--bg-inset)" stroke="var(--border-hairline)" stroke-width="1"/>' +
               '<text x="0" y="3.3" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="9.5" font-weight="600" fill="var(--ink-secondary)">' +
                 esc(ordinalCentury(c)) +
               '</text>' +
             '</g>';
    }).join("");

    this.guidesG.innerHTML = boundaryMarkup + headerMarkup;

    // Curved edges + collision-free direct edge labels at current zoom scale k
    var occupiedBoxes = nodes.map(function (s) {
      var p = pos[s.id];
      var halfW = (p.pillW * k) / 2;
      var halfH = (p.pillH * k) / 2;
      return {
        x1: p.x - halfW,
        y1: p.y - halfH,
        x2: p.x + halfW,
        y2: p.y + halfH
      };
    });

    var edgeMarkup = [];
    var labelMarkup = [];
    var labelBoxes = occupiedBoxes.slice();
    var boundLeft = vb.x + 8 * k;
    var boundRight = vb.x + vb.w - 8 * k;
    var boundTop = vb.y + 32 * k;
    var boundBottom = vb.y + vb.h - 12 * k;

    edges.forEach(function (edge, idx) {
      var pa = pos[edge.a];
      var pb = pos[edge.b];
      if (!pa || !pb) return;

      var touchesSelected = selected && (edge.a === selected.id || edge.b === selected.id);
      var sameCol = Math.abs(pa.x - pb.x) < 1;
      var dx = pb.x - pa.x;
      var dy = pb.y - pa.y;
      var bow = sameCol
        ? (idx % 2 === 0 ? -56 : 56)
        : ((idx % 2 === 0 ? -1 : 1) * Math.min(44, Math.max(18, Math.abs(dx) * 0.12)));

      var c1 = { x: sameCol ? pa.x + bow : pa.x + dx * 0.36, y: sameCol ? pa.y + dy * 0.25 : pa.y + bow };
      var c2 = { x: sameCol ? pb.x + bow : pb.x - dx * 0.36, y: sameCol ? pb.y - dy * 0.25 : pb.y + bow };

      var d = "M " + pa.x.toFixed(1) + "," + pa.y.toFixed(1) +
              " C " + c1.x.toFixed(1) + "," + c1.y.toFixed(1) +
              " " + c2.x.toFixed(1) + "," + c2.y.toFixed(1) +
              " " + pb.x.toFixed(1) + "," + pb.y.toFixed(1);

      var stroke = touchesSelected ? "var(--crimson)" : "var(--border-strong)";
      var strokeW = touchesSelected ? "2.4" : "1.3";
      var dash = touchesSelected ? "" : ' stroke-dasharray="3,3"';
      var opacity = touchesSelected ? "0.88" : "0.55";

      edgeMarkup.push(
        '<path class="net-edge" data-edge-a="' + esc(edge.a) + '" data-edge-b="' + esc(edge.b) + '" ' +
        'd="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + strokeW + '"' + dash + ' vector-effect="non-scaling-stroke" opacity="' + opacity + '"/>'
      );

      if (touchesSelected) {
        var rel = edge.relations.find(function (r) { return r.fromId === selected.id; }) || edge.relations[0];
        var labelText = rel ? rel.relationType : "";
        if (labelText.length > 22) labelText = labelText.slice(0, 20) + "…";
        var pillW = Math.min(136, Math.max(64, labelText.length * 5.2 + 12));
        var pillH = 15;
        var scaledHalfW = (pillW * k) / 2;
        var scaledHalfH = (pillH * k) / 2;

        // Try candidate positions along Bezier curve + vertical offsets to avoid overlap
        var tCandidates = [0.5, 0.38, 0.62, 0.28, 0.72];
        var yOffsets = [0, -14 * k, 14 * k, -26 * k, 26 * k];
        var chosen = null;

        for (var ti = 0; ti < tCandidates.length && !chosen; ti++) {
          var pt = cubicBezierPoint(pa, c1, c2, pb, tCandidates[ti]);
          for (var yi = 0; yi < yOffsets.length; yi++) {
            var cy = pt.y + yOffsets[yi];
            var box = {
              x1: pt.x - scaledHalfW,
              y1: cy - scaledHalfH,
              x2: pt.x + scaledHalfW,
              y2: cy + scaledHalfH
            };
            if (box.x1 < boundLeft || box.x2 > boundRight || box.y1 < boundTop || box.y2 > boundBottom) continue;
            var collides = labelBoxes.some(function (b) { return boxesOverlap(box, b, 3 * k); });
            if (!collides) {
              chosen = { x: pt.x, y: cy, box: box };
              break;
            }
          }
        }

        if (chosen) {
          labelBoxes.push(chosen.box);
          labelMarkup.push(
            '<g class="net-edge-label" pointer-events="none" transform="translate(' + chosen.x.toFixed(1) + ',' + chosen.y.toFixed(1) + ') scale(' + ks + ')">' +
              '<rect x="' + (-pillW / 2).toFixed(1) + '" y="-7.5" width="' + pillW.toFixed(1) + '" height="' + pillH + '" rx="7.5" fill="var(--overlay-pill-bg)" stroke="var(--crimson-border)" stroke-width="0.9"/>' +
              '<text x="0" y="3" text-anchor="middle" font-family="Inter,sans-serif" font-size="9" font-weight="600" fill="var(--crimson)">' +
                esc(labelText) +
              '</text>' +
            '</g>'
          );
        }
      }
    });

    this.edgesG.innerHTML = edgeMarkup.join("");
    this.labelsG.innerHTML = labelMarkup.join("");

    // Render nodes scaled cleanly at constant screen size
    this.nodesG.innerHTML = nodes.map(function (s) {
      var p = pos[s.id];
      var isSel = selected && s.id === selected.id;
      var rx = -p.pillW / 2;
      var ry = -p.pillH / 2;

      var bgFill = isSel ? "var(--bg-selected)" : (s.status === "Blessed" ? "var(--slate-soft)" : "var(--bg-elevated)");
      var borderCol = isSel ? "var(--crimson)" : (isDoctor(s) ? "var(--gold)" : (s.status === "Blessed" ? "var(--slate)" : "var(--border-strong)"));
      var borderW = isSel ? "2.2" : "1.2";

      var halo = isSel
        ? '<rect x="' + (rx - 3.5) + '" y="' + (ry - 3.5) + '" width="' + (p.pillW + 7) + '" height="' + (p.pillH + 7) + '" rx="10" fill="none" stroke="var(--crimson-halo)" stroke-width="2.5"/>'
        : "";

      var spanBar = "";
      if (p.isMulti) {
        var halfSpan = Math.min(34, p.pillW * 0.36);
        var by = (p.pillH / 2 + 4.5).toFixed(1);
        var barStroke = isSel ? "var(--crimson)" : "var(--border-strong)";
        var dotFill = isSel ? "var(--crimson)" : "var(--ink-secondary)";
        spanBar =
          '<line x1="' + (-halfSpan).toFixed(1) + '" y1="' + by + '" x2="' + halfSpan.toFixed(1) + '" y2="' + by + '" stroke="' + barStroke + '" stroke-width="1.3" stroke-dasharray="2,2"/>' +
          '<circle cx="' + (-halfSpan).toFixed(1) + '" cy="' + by + '" r="1.9" fill="' + dotFill + '"/>' +
          '<circle cx="' + halfSpan.toFixed(1) + '" cy="' + by + '" r="1.9" fill="' + dotFill + '"/>';
      }

      var badgeDot = s.isMartyr
        ? '<circle cx="' + (rx + 9) + '" cy="0" r="3.3" fill="var(--crimson)"/>'
        : (isDoctor(s)
            ? '<circle cx="' + (rx + 9) + '" cy="0" r="3.3" fill="var(--gold)"/>'
            : '<circle cx="' + (rx + 9) + '" cy="0" r="3" fill="var(--ink-muted)"/>');

      return '<g class="net-node" data-net-saint="' + esc(s.id) + '" transform="translate(' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ') scale(' + ks + ')" style="cursor:pointer;">' +
               halo +
               spanBar +
               '<rect x="' + rx + '" y="' + ry + '" width="' + p.pillW + '" height="' + p.pillH + '" rx="7" fill="' + bgFill + '" stroke="' + borderCol + '" stroke-width="' + borderW + '"/>' +
               badgeDot +
               '<text x="' + (rx + 16) + '" y="-1.5" font-family="Cormorant Garamond,Georgia,serif" font-size="12.5" font-weight="700" fill="var(--ink-primary)">' + esc(p.short) + '</text>' +
               '<text x="' + (rx + 16) + '" y="9.8" font-family="JetBrains Mono,monospace" font-size="8.5" fill="var(--ink-secondary)">' + esc(p.subMeta) + '</text>' +
             '</g>';
    }).join("");
  };

  global.SaintNetworkController = SaintNetworkController;
})(window);
