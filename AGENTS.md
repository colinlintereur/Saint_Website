# AGENTS.md — Sanctorum Project Guide

Concise project context, settled UX/design rules, architecture notes, and rejected approaches so every new conversation stays aligned.

---

## 1. Project Overview, Tech Stack & Commands

- **Sanctorum**: Catholic Saint & Blessed structured data catalog, geographic life-journey atlas, chronological lineage network, and Modern Roman (1969) liturgical calendar.
- **Current Prototype Stack**:
  - Zero-build static HTML/CSS/JS using `window.*` IIFE modules:
    - [index.html](index.html) — App shell, unified top filter bar + floating facet drawer, workbench, calendar view, and inspector container.
    - [styles.css](styles.css) — CSS custom properties for `Parchment` & `Nocturne` themes, locked desktop viewport layout, rank-colored feast chips, and VS Code-style 3-dot ratio resizers.
    - [data/saints.js](data/saints.js) — `window.SAINT_CATALOG_DATA` with **25 initial entries** (**22 Saints**, **3 Blesseds**; schema ready for `Venerable` and `Servant of God`).
    - [js/map.js](js/map.js) — `window.SaintMapController` (Leaflet `1.9.4` + Esri `World_Light_Gray_Base` & zoom-gated `World_Light_Gray_Reference`, plus offline SVG **Archival Vector** fallback).
    - [js/network.js](js/network.js) — `window.SaintNetworkController` (scalable chronological SVG saint-association graph).
    - [js/app.js](js/app.js) — Application state, filtering/sorting, `On This Day` banner, era scrubber, table, calendar, tooltips, resizers, and inspector rendering.
  - External CDN assets: Google Fonts (`Cormorant Garamond`, `EB Garamond`, `Inter`, `JetBrains Mono`) and Leaflet `1.9.4` (`unpkg.com`).

### Commands & Workflow
- **Install**: None (zero npm dependencies, no build step).
- **Run locally**:
  ```bash
  python3 -m http.server 8123
  ```
  Then open `http://localhost:8123/`.
- **Verify JS syntax** (required after every JS edit):
  ```bash
  node --check data/saints.js js/map.js js/network.js js/app.js
  ```
- **Cache-busting rule**: Whenever making functional edits to `styles.css` or any `.js` file, bump the `?v=YYYYMMDDx` query string across all 5 local asset tags in `index.html` (currently `?v=20261122o`).
- **Deploy**: Serve or deploy the static repository root directly (GitHub Pages, Cloudflare Pages, etc.).
- **WSL browser note**: When using Antigravity `/browser` inside WSL, run Linux Google Chrome inside WSL so `chrome-devtools-mcp` attaches locally instead of crossing the WSL/Windows boundary.

---

## 2. Settled Design & UX Preferences

- **Structured Data First (No Long Biographies)**: Present 1–2 sentence bullet points split cleanly between **Historical Record** (documented/archival) and **Sacred Tradition & Devotion** (hagiography/piety), each clickable to citations in a **Transparent Source Ledger** that explains *why* every source is used.
- **Themes**: Support exactly **Parchment** (warm aged parchment & umber light theme, default) and **Nocturne** (candlelit dark walnut dark theme). Never use stark pure white backgrounds.
- **Typography**:
  - `Cormorant Garamond` for titles and headings.
  - `Inter` for UI controls and body text.
  - `JetBrains Mono` for years, order codes, and tabular metadata.
  - `EB Garamond` (`16px` italic, `var(--ink-primary)`) for `.primary-text-incipit` quoted primary-text excerpts.
- **Zero-Scroll Desktop Shell (`> 1020px`)**: `body` is locked to `100vh` / `100dvh` (`overflow: hidden`); the table, inspector card, and calendar scroll independently flush to the window bottom. Below `1020px`, the layout reverts to normal stacked document scrolling.
- **VS Code-Style 3-Dot Ratio Pane Resizers**:
  - `#col-resizer` controls `--left-col-fr` / `--right-col-fr` (default `66.5fr` / `33.5fr`, clamped `35%–78%`), persisted in `localStorage` as `sanctorum_col_ratio`.
  - `#row-resizer` controls `--stage-row-ratio` / `--table-row-ratio` (default `48` / `52`, clamped `28%–75%`), persisted as `sanctorum_row_ratio`.
  - Proportions are stored and applied as **ratios** (never fixed pixels) so window resizing maintains layout geometry. Double-click or `Enter`/`Home` resets to defaults; `#row-resizer` hides when the visual stage is closed.
- **Concise Unified Top Filter Bar**: Contains a universal text search box, removable active-filter pills, `Filters: On/Paused` toggle, `Reset` button, and `Edit Filters` button opening `#advanced-filter-drawer` as a floating overlay (`position: absolute`, with `.site-header` at `z-index: 1200`) so opening filters never compresses the workbench.
- **Catalog Table (7 Columns)**:
  1. `Saint / Blessed` (name + status badge + religious order badge only)
  2. `Modern Feast`
  3. `Born`
  4. `Died`
  5. `Canonized`
  6. `Birth Location` (sortable city/country extracted cleanly, with full historical + modern tooltip)
  7. `Vocation & Titles` (chips: vocation, `Martyr`, `Church Father`, `Doctor`, `Founder`, `Reformer`, `Missionary`, `Mystic`, `Confessor`, `Artist`)
- **Feast Chips (Option A — Feast Rank Colors Only)**: Table (`Modern Feast`) and Liturgical Calendar (monthly grid + `All Year` ledger) color strictly by feast rank—never by liturgical vestment color (Red/White):
  - `Solemnity` (Crimson)
  - `Feast` (Gold)
  - `Obligatory Memorial` (Slate)
  - `Optional Memorial` (dashed Sage)
  - `Blessed Proper` (dashed Plum)
  Calendar grid chips show Saint name + feast rank. Clicking a feast in the Inspector jumps straight to that day in the Liturgical Calendar without scrolling the whole page down.
- **Religious Order Tooltips**: Hovering any `.has-order-tooltip` badge shows `#order-tooltip`, expanding the abbreviation via `RELIGIOUS_ORDER_DIRECTORY` into `Full Official Name (Common Name)` (e.g., `O.F.M.` → `Order of Friars Minor (Franciscans)`).
- **Map UX**:
  - Zoom capped at `0–11` (avoids anachronistic modern suburban/street detail).
  - City/region reference labels (`World_Light_Gray_Reference`) hidden below zoom 8 (`opacity: 0`), fading in at zoom `8` (`0.45`) and `9–11` (`0.62`) so overview pins stay uncluttered.
  - Every location records `historicalPlace`, `modernPlace`, and `locationPrecision` (`shrine` | `city` | `region`).
  - Default `context` pin mode colors only the selected saint and renders all other saints as muted gray dots; switching saints closes any stale Leaflet popup.
- **Lineage Network (Option 1)**:
  - Constant screen-size scaling across zoom/pan (`k = (vb.w / CANVAS_W) * UI_SCALE`, `UI_SCALE = 1.24`).
  - Vertical dashed lines mark **century ends** (double-dashed across gaps), with century header pills centered in each century band.
  - Multi-century saints straddle the shared century boundary with a local-scaled `spanBar`; subtitles show religious order/status only (no century text) and use canvas-measured text widths (`measureTextW`) so long names never overflow pill bounds.
- **Modern Roman Calendar & Verified Sources**:
  - Modern Roman (1969) liturgical calendar + `On This Day` banner with `Prev Feast` / `Today` / `Next Feast` stepping and upcoming-feast fallback.
  - Every source in `sources[]` (**75/75**) must carry a direct, verified `https://` URL (never ungrounded guesses or `vertexaisearch` grounding redirect URLs).
  - Inspector hero badges deduplicate `Martyr` and canonization status against `ecclesialTitles[]` (e.g., Bl. Miguel Pro never displays `Martyr` twice).

---

## 3. Architectural & Implementation Decisions

- **Prototype State & Rendering**: Central `state` in `js/app.js` drives filtered/sorted views via `renderAll()`, delegating map and lineage graph updates to `SaintMapController` (`js/map.js`) and `SaintNetworkController` (`js/network.js`).
- **Smooth Map & Arrow-Key Performance**:
  - Life-journey dashed lines render in a screen-space SVG `journeyPane` (`z-index: 450`) aligned to marker DOM rects (`_syncJourneyOverlay`) rather than Leaflet geographic polylines, preventing stroke distortion during zoom/pan.
  - Default `context` map mode updates affected markers in place via `setIcon()` instead of calling `clearLayers()`, avoiding pin flicker.
  - `_scheduleFitToSaint` debounces rapid/keyboard selections (`160ms`) and disables animation on rapid or cross-continent jumps; Esri layers use `updateWhenIdle: true`, `updateWhenZooming: false`, `keepBuffer: 4`.
  - `selectSaint(..., { fastSelection: true })` handles `ArrowUp`/`ArrowDown` navigation by toggling row highlight classes and deferring map fit (`deferFit: true`), skipping table DOM rebuilds and hidden calendar renders.
- **Locked-In Future Production Stack** *(for scaling to >10,000 saints + moderated editing)*:
  - **App/UI**: **SvelteKit (Svelte 5 + TypeScript)** + **TanStack Virtual** for virtualized table rows.
  - **Database**: **SQLite in WAL mode** (`better-sqlite3` or `bun:sqlite` + **FTS5** + **Drizzle ORM**) on persistent storage (Fly.io / Railway / VPS) with **Litestream** streaming backups to Cloudflare R2/S3, plus `saint_edit_proposals` and `saint_revisions` tables for moderated edits.
  - **Map**: **MapLibre GL JS** (WebGL GPU layers + clustering for 50k+ pins) + self-hosted `zoom 0–11` **Protomaps (`PMTiles`)** (~2–4 GB on Cloudflare R2 free tier) natively themed for Parchment & Nocturne.

---

## 4. Do Not Revert / Rejected Approaches

- **No pure-white palette**: Rejected early as too glaring; always use Parchment or Nocturne tokens.
- **No long narrative biographies**: Keep 1–2 sentence structured Historical vs. Tradition bullets.
- **No dual 1962/1969 calendars**: Use the Modern Roman (1969) calendar only.
- **No liturgical vestment color dots (`Red`/`White`) on table or calendar feast chips**: Color strictly by feast rank (Option A).
- **No `Pins` or `Sources` columns in the catalog table**: Keep them replaced by `Birth Location` and `Vocation & Titles`.
- **No permanent text labels under selected map pins**: Explicitly declined to avoid clutter.
- **No map zoom above 11 and no commercial tile APIs (Mapbox/MapTiler/Stadia)**.
- **No coloring non-selected saints on the map in default `context` mode**.
- **No fixed-pixel split panes and no full-page desktop scrolling (`> 1020px`)**.
- **No Lineage Network Options 2–4, no century labels in node subtitles, and no vertical grid lines down band centers** (lines mark century ends only).
- **No `14px` muted Cormorant Garamond for `.primary-text-incipit`**: Keep `16px` italic `EB Garamond` in primary ink.
- **No Leaflet `L.polyline` for journey paths and no `clearLayers()` on every `context` saint change**.
- **No unlinked `sources[]` entries and no `vertexaisearch` proxy URLs**.

---

## 5. Current Status & Next Steps

### Completed
- Full 25-entry structured catalog (`data/saints.js`) with **75/75** verified `https://` source links, historical/modern location pairs, primary text incipits, patronages, iconography, and associations.
- Parchment & Nocturne themes, locked `100vh` desktop workbench, VS Code-style 3-dot ratio resizers, floating filter drawer, 7-column sortable table with instant religious order tooltips, smooth arrow-key navigation, rank-colored table & calendar feast chips, zoom-gated map labels, stale popup dismissal, and Option 1 Lineage Network.

### Known Quirk / Immediate TODO
- **Stale `:focus` outline on clicked map pins**: Leaflet adds `tabindex="0"` to `.leaflet-marker-icon.saint-pin-icon`. Clicking a map pin gives it DOM focus; switching saints via arrow keys or table click reuses that marker in place and shrinks it into a muted gray dot while Chromium's default orange `:focus` ring stays painted around it.
  - **Planned fix**: Add `.saint-pin-icon:focus:not(:focus-visible) { outline: none; }` (plus a subtle `:focus-visible` ring) in `styles.css`, and blur any focused `.leaflet-marker-icon` belonging to a previous saint inside `_closeStalePopup` in `js/map.js` (remembering to bump `?v=` in `index.html`).

### Next Steps
1. Fix the clicked map pin `:focus` ring quirk above.
2. Expand the catalog dataset beyond 25 entries (including `Venerable` and `Servant of God` entries).
3. When ready to scale past prototype size (>10,000 entries + moderated editing), migrate to the locked-in **SvelteKit + SQLite (WAL/FTS5) + MapLibre GL JS / PMTiles** stack.
