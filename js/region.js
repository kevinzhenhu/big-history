/* 地区标签页（欧洲、美洲共用）：历代疆域 + 时期轴 + 大事件轴（中英文）
 * 每个地区用 makeRegion(配置) 生成；页面元素 id 以 eu 为模板，美洲把 eu 换成 am。 */
window.makeRegion = function (C) {
  'use strict';
  const KEY = C.key;
  const $ = (id) => document.getElementById(KEY === 'eu' ? id : id.replace(/(^|-)eu(?=-|$)/g, '$1' + KEY));
  const HX = window.HX;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const PERIODS = C.periods;
  const EVENTS = C.events.slice().sort((a, b) => a.year - b.year);
  let SNAPS = [];  // 疆域数据在第一次打开该标签页时才加载，见 build()
  const ZH = C.names || {};
  const MIN_YEAR = PERIODS[0].from, MAX_YEAR = PERIODS[PERIODS.length - 1].to;
  const svgEl = (tag, attrs) => { const el = document.createElementNS(SVG_NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; };
  const en = () => HX.isEn();
  const T = (o, k) => (en() ? o['en' + k] || o['zh' + k] : o['zh' + k]);
  const pName = (p) => (en() ? p.en : p.zh);
  const eName = (e) => (en() ? e.en : e.zh);
  const eTl = (e) => (en() ? e.tlEn || e.en : e.zh);
  const nm = (n) => (en() ? n : ZH[n] || n);
  const evStart = (e) => e.year, evEnd = (e) => (e.endYear != null ? e.endYear : e.year);
  let built = false;

  /* ---------- 投影（以欧洲为中心的等积圆锥投影） ---------- */
  const proj = C.proj;
  const svg = $('map-eu');
  let home, view, K = 1;

  // 差分编码（经纬度×100）解码为 SVG 路径
  const pathCache = new WeakMap();
  function featPath(f) {
    let d = pathCache.get(f);
    if (d) return d;
    d = '';
    for (const poly of f.g) for (const flat of poly) {
      let x = 0, y = 0;
      for (let i = 0; i < flat.length; i += 2) {
        x += flat[i]; y += flat[i + 1];
        const [px, py] = proj([x / 100, y / 100]);
        d += (i ? 'L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1);
      }
      d += 'Z';
    }
    pathCache.set(f, d);
    return d;
  }

  function build() {
    built = true;
    SNAPS = ((typeof C.snaps === 'function' ? C.snaps() : C.snaps) || []).slice().sort((a, b) => a.y - b.y);
    const g = $('eu-base');
    for (const c of (typeof C.base === 'function' ? C.base() : C.base) || []) {
      let d = '';
      for (const poly of c.p) for (const ring of poly) {
        ring.forEach((pt, i) => { const [x, y] = proj(pt); d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); });
        d += 'Z';
      }
      g.appendChild(svgEl('path', { d, class: 'eu-land' }));
    }
    const pts = C.home.map(proj);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    home = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
    view = Object.assign({}, home);
    buildMarkers();
    buildTimeline();
  }
  function computeK() { const r = svg.getBoundingClientRect(); K = Math.max(view.w / (r.width || 1), view.h / (r.height || 1)) || 1; }
  function applyView() {
    svg.setAttribute('viewBox', [view.x, view.y, view.w, view.h].join(' '));
    computeK(); sizeAll();
  }
  // 只在值真的变化时才写属性，避免每走一年都让浏览器重新排版所有文字
  const setA = (el, k, v) => { v = String(v); if (el.getAttribute(k) !== v) el.setAttribute(k, v); };
  const setSW = (el, v) => { if (el.style.strokeWidth !== v) el.style.strokeWidth = v; };
  function sizeAll() {
    for (const t of svg.querySelectorAll('[data-fs]')) {
      setA(t, 'font-size', +t.dataset.fs * K); setSW(t, 3 * K + 'px');
    }
    for (const c of svg.querySelectorAll('[data-r]')) setA(c, 'r', +c.dataset.r * K);
    // 疆域名称：面积太小就不显示，避免挤在一起
    for (const t of $('eu-labels').children) {
      const pxArea = +t.dataset.area / (K * K);
      const dv = pxArea > +t.dataset.need ? '' : 'none'; if (t.style.display !== dv) t.style.display = dv;
    }
    layoutEventLabels();
  }
  function zoomAt(f, cx, cy) {
    const nw = Math.min(home.w * 1.25, Math.max(home.w / 14, view.w * f)); f = nw / view.w;
    view.x = cx - (cx - view.x) * f; view.y = cy - (cy - view.y) * f; view.w *= f; view.h *= f; applyView();
  }
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    zoomAt(e.deltaY > 0 ? 1.15 : 1 / 1.15, p.x, p.y);
  }, { passive: false });
  let drag = null;
  svg.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.ev-marker')) return;
    drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y }; svg.setPointerCapture(e.pointerId);
  });
  svg.addEventListener('pointermove', (e) => {
    if (!drag) return;
    view.x = drag.vx - (e.clientX - drag.x) * K; view.y = drag.vy - (e.clientY - drag.y) * K;
    svg.setAttribute('viewBox', [view.x, view.y, view.w, view.h].join(' '));
  });
  svg.addEventListener('pointerup', () => (drag = null));
  svg.addEventListener('pointercancel', () => (drag = null));
  if (window.MOB) MOB.pinch(svg, { zoomAt, cancel: () => (drag = null), shift: (dx, dy) => { view.x += dx; view.y += dy; applyView(); } });
  const ctr = () => [view.x + view.w / 2, view.y + view.h / 2];
  $('eu-zoom-in').addEventListener('click', () => zoomAt(1 / 1.4, ...ctr()));
  $('eu-zoom-out').addEventListener('click', () => zoomAt(1.4, ...ctr()));
  $('eu-zoom-reset').addEventListener('click', () => { Object.assign(view, home); applyView(); });
  function ensureVisible(coord) {
    const [x, y] = proj(coord), m = 0.12;
    const cov = window.MOB ? MOB.covered(svg) : 0;  // 手机：下面一截被卡片挡住
    if (x < view.x + view.w * m || x > view.x + view.w * (1 - m) || y < view.y + view.h * m || y > view.y + view.h * (1 - m - cov)) {
      view.x = x - view.w / 2; view.y = y - view.h * (1 - cov) / 2; applyView();
    }
  }

  /* ---------- 历代疆域 ---------- */
  const COLORS = ['#7fb3d5', '#e3b448', '#8fbf6a', '#c98b5b', '#a98bd1', '#e07a8a', '#5fbfb0', '#f0a07a',
    '#8fa9c9', '#d4a5b0', '#a9c15f', '#d9a05b', '#9cc5b0', '#c48fc0', '#e6c08a', '#b0b86a'];
  const colorOf = (s) => { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return COLORS[h % COLORS.length]; };
  const snapAt = (y) => { let s = SNAPS[0]; for (const x of SNAPS) if (x.y <= y) s = x; return s; };
  let curSnap = null, curLang = null;
  function drawBorders(y) {
    const s = snapAt(y);
    if (s === curSnap && curLang === HX.isEn()) return;
    curSnap = s; curLang = HX.isEn();
    const gB = $('eu-borders'), gL = $('eu-labels');
    gB.textContent = ''; gL.textContent = '';
    const feats = s.f.slice().sort((a, b) => b.area - a.area);
    for (const f of feats) {
      const p = svgEl('path', { d: featPath(f), class: 'eu-pol', fill: colorOf(f.s || f.n), 'fill-rule': 'evenodd' });
      const t = svgEl('title', {}); t.textContent = nm(f.n) + (f.s ? ' · ' + nm(f.s) : ''); p.appendChild(t);
      gB.appendChild(p);
    }
    for (const f of feats) {
      const [x, yy] = proj(f.a);
      const label = nm(f.n);
      if (!label || !label.trim() || /^[\d\s]+$/.test(label) || (C.noLabel && C.noLabel(f))) continue;
      const big = f.area > 60;
      const fs = big ? 15 : f.area > 8 ? 12.5 : 11;
      const t = svgEl('text', { x, y: yy, class: 'eu-label' });
      t.textContent = label;
      t.dataset.nk = f.n; t.dataset.nt = KEY;
      // 估算“地图单位面积”；对应屏幕面积需大于文字所占面积才显示
      const a = proj([f.a[0] - 1, f.a[1] - 1]), b = proj([f.a[0] + 1, f.a[1] + 1]);
      const unitPerDeg2 = Math.abs((b[0] - a[0]) * (b[1] - a[1])) / 4;
      t.dataset.area = f.area * unitPerDeg2;
      t.dataset.need = HX.textW(label, fs) * fs * 1.6;
      t.dataset.fs = fs;
      if (big) t.style.fontWeight = 700;
      gL.appendChild(t);
    }
    const next = SNAPS[SNAPS.indexOf(s) + 1];
    const range = HX.fmtShort(s.y) + ' – ' + (next ? HX.fmtShort(next.y - 1) : (en() ? 'today' : '今'));
    $('eu-snap').textContent = range;
    $('eu-note').textContent = en() ? 'Borders are approximate (map of ' + HX.fmtShort(s.y) + ')' : '边界为示意（' + HX.fmtShort(s.y) + ' 年疆域图）';
    sizeAll();
  }

  /* ---------- 事件标记 ---------- */
  let markers = [];
  function buildMarkers() {
    const g = $('eu-events');
    markers = EVENTS.map((ev, i) => {
      const [x, y] = proj(ev.coord);
      const grp = svgEl('g', { class: 'ev-marker' + (ev.t === 2 ? ' minor' : '') });
      const ring = svgEl('circle', { class: 'ring', cx: x, cy: y }); ring.dataset.r = 7;
      const dot = svgEl('circle', { class: 'dot', cx: x, cy: y }); dot.dataset.r = ev.t === 2 ? 5.5 : 7;
      const core = svgEl('circle', { class: 'core', cx: x, cy: y }); core.dataset.r = 2.6;
      const t = svgEl('text', { x, y }); t.dataset.fs = 13;
      const tip = svgEl('title', {});
      grp.append(ring, dot, core, t, tip);
      grp.addEventListener('click', (e) => { e.stopPropagation(); selectEvent(i); });
      g.appendChild(grp);
      return { g: grp, t, tip, x, y, visible: false };
    });
  }
  function layoutEventLabels() {
    const placed = markers.filter((m) => m.visible).map((m) => [m.x - 8 * K, m.y - 8 * K, m.x + 8 * K, m.y + 8 * K]);
    const order = markers.map((m, i) => i).filter((i) => markers[i].visible).sort((a, b) => (b === sel) - (a === sel) || ((EVENTS[a].t || 1) - (EVENTS[b].t || 1)) || EVENTS[b].year - EVENTS[a].year);
    for (const i of order) {
      const m = markers[i], fs = i === sel ? 14 : 12.5;
      m.t.dataset.fs = fs; setA(m.t, 'font-size', fs * K);
      const w = HX.textW(m.t.textContent, fs) * K, h = fs * 1.1 * K, gap = 10 * K;
      const cands = [[m.x + gap, m.y + h * 0.35, 'start', m.x + gap, m.y - h / 2], [m.x - gap, m.y + h * 0.35, 'end', m.x - gap - w, m.y - h / 2],
        [m.x, m.y - gap, 'middle', m.x - w / 2, m.y - gap - h], [m.x, m.y + gap + h * 0.8, 'middle', m.x - w / 2, m.y + gap]];
      let ok = null;
      for (const c of cands) {
        const box = [c[3], c[4], c[3] + w, c[4] + h];
        if (!placed.some((p) => box[0] < p[2] && box[2] > p[0] && box[1] < p[3] && box[3] > p[1])) { ok = c; placed.push(box); break; }
      }
      if (ok) { setA(m.t, 'x', ok[0]); setA(m.t, 'y', ok[1]); setA(m.t, 'text-anchor', ok[2]); m.t.style.display = ''; }
      else m.t.style.display = 'none';
    }
  }

  /* ---------- 时间轴 ---------- */
  // 1800年以后事件密集，放大显示
  const SEGS = C.segs;
  const TOTAL = SEGS.reduce((a, s) => a + (s.to - s.from) * s.w, 0);
  let W = 1000, tlZoom = 1;
  const xOf = (y) => { let u = 0; for (const s of SEGS) { if (y <= s.to) { u += (Math.max(y, s.from) - s.from) * s.w; break; } u += (s.to - s.from) * s.w; } return (u / TOTAL) * W; };
  const yearOf = (x) => { let u = (x / W) * TOTAL; for (const s of SEGS) { const len = (s.to - s.from) * s.w; if (u <= len) return s.from + u / s.w; u -= len; } return MAX_YEAR; };
  const inner = $('tl-inner-eu'), scroller = $('tl-scroll-eu');
  let segEls = [], evEls = [];
  function buildTimeline() {
    segEls = PERIODS.map((p) => {
      const el = document.createElement('div'); el.className = 'dyn-seg'; el.style.background = p.color;
      $('tl-periods-eu').appendChild(el); return el;
    });
    evEls = EVENTS.map((ev, i) => {
      const tick = document.createElement('div'); tick.className = 'ev-tick';
      const stem = document.createElement('div'); stem.className = 'ev-stem';
      const label = document.createElement('div'); label.className = 'ev-label';
      tick.dataset.ev = label.dataset.ev = i;
      let span = null;
      if (evEnd(ev) !== ev.year) { span = document.createElement('div'); span.className = 'ev-span'; }
      const box = $('tl-events-eu'); if (span) box.appendChild(span); box.append(stem, label, tick);
      return { tick, stem, label, span };
    });
  }
  function layoutTimeline() {
    W = Math.max(scroller.clientWidth - 24, 3000) * tlZoom;
    inner.style.width = W + 'px';
    const callouts = [];
    PERIODS.forEach((p, i) => {
      const el = segEls[i], left = xOf(p.from), width = Math.max(2, xOf(p.to) - left);
      el.style.left = left + 'px'; el.style.width = width + 'px';
      el.title = pName(p) + '：' + HX.fmtShort(p.from) + '—' + HX.fmtShort(p.to);
      const full = pName(p);
      el.classList.remove('vertical');
      if (width >= HX.textW(full, 13) + 8) el.textContent = full;
      else { el.textContent = ''; callouts.push({ go: () => { stopPlay(); setYear(p.from); }, center: left + width / 2, text: full, title: el.title, color: p.color }); }
    });
    HX.placeCallouts(inner, callouts);
    const levels = window.MOB && MOB.is() ? [6, 30, 54] : [8, 30, 52, 74];  // 手机：三行
    const occ = levels.map(() => []); // 每层已占用的 [左, 右]
    const free = (k, a, b) => !occ[k].some(([l, r]) => a < r + 6 && b > l - 6);
    const order = EVENTS.map((_, i) => i).sort((a, b) => ((EVENTS[a].t || 1) - (EVENTS[b].t || 1)) || EVENTS[a].year - EVENTS[b].year);
    for (const i of order) {
      const ev = EVENTS[i];
      const { tick, stem, label, span } = evEls[i];
      label.textContent = eTl(ev);
      tick.title = eName(ev) + ' (' + HX.fmtShort(ev.year) + ')';
      const x = xOf(ev.year);
      tick.style.left = x + 'px';
      tick.classList.toggle('minor', ev.t === 2);
      if (span) { span.style.left = x + 'px'; span.style.width = (xOf(evEnd(ev)) - x) + 'px'; }
      const w = label.offsetWidth || HX.textW(label.textContent, 12.5) + 16;
      let lv = levels.findIndex((_, k) => free(k, x - w / 2, x + w / 2));
      if (lv < 0 && ev.t !== 2) lv = levels.length - 1;  // 主要事件一定显示
      const show = lv >= 0;
      label.hidden = stem.hidden = !show;
      label.classList.toggle('minor', ev.t === 2);
      if (!show) continue;
      occ[lv].push([x - w / 2, x + w / 2]);
      label.style.left = x + 'px'; label.style.top = levels[lv] + 'px';
      stem.style.left = x + 'px'; stem.style.top = '0px'; stem.style.height = levels[lv] + 'px';
    }
    const r = $('tl-ruler-eu'); r.textContent = '';
    const steps = [10, 20, 50, 100, 200, 500];
    let lastL = -Infinity, lastM = -Infinity;
    const minor = 10;
    for (let y = MIN_YEAR; y <= MAX_YEAR; y += minor) {
      const x = xOf(y);
      const major = steps.find((s) => s * ((xOf(y + s) - x) / s || 0) >= 56) || 500;
      const isMajor = y % major === 0;
      if (!isMajor && (x - lastM < 6 || y % 50 !== 0 && x - lastM < 12)) continue;
      lastM = x;
      const t = document.createElement('div'); t.className = 'rt ' + (isMajor ? 'major' : 'minor'); t.style.left = x + 'px'; r.appendChild(t);
      if (isMajor && x - lastL >= 52) {
        lastL = x;
        const l = document.createElement('div'); l.className = 'rl'; l.style.left = x + 'px';
        l.textContent = y === 0 ? HX.ui('ce') : en() && y < 0 ? -y + ' BC' : HX.fmtShort(y);
        r.appendChild(l);
      }
    }
    $('tl-cursor-eu').style.left = xOf(year) + 'px';
  }
  function keepCursorVisible() {
    const x = xOf(year), sl = scroller.scrollLeft, cw = scroller.clientWidth;
    if (x < sl + 40 || x > sl + cw - 40) scroller.scrollLeft = x - cw / 2;
  }
  let tl = null;
  const yearAt = (cx) => Math.round(yearOf(cx - inner.getBoundingClientRect().left));
  inner.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    stopPlay();
    const el = e.target.closest('[data-ev]');
    tl = { ev: el ? +el.dataset.ev : -1, sx: e.clientX, moved: false };
    if (tl.ev < 0) setYear(yearAt(e.clientX));
    try { inner.setPointerCapture(e.pointerId); } catch (_) { /* 忽略 */ }
  });
  inner.addEventListener('pointermove', (e) => {
    const x = e.clientX - inner.getBoundingClientRect().left, hv = $('tl-hover-eu');
    hv.style.display = 'block'; hv.style.left = x + 'px'; hv.firstChild.textContent = HX.fmtYear(Math.round(yearOf(x)) || 1);
    if (!tl) return;
    if (Math.abs(e.clientX - tl.sx) > 3) tl.moved = true;
    if (tl.moved || tl.ev < 0) setYear(yearAt(e.clientX));
  });
  inner.addEventListener('pointerleave', () => ($('tl-hover-eu').style.display = 'none'));
  inner.addEventListener('pointerup', () => { if (tl && tl.ev >= 0 && !tl.moved) selectEvent(tl.ev); tl = null; });
  inner.addEventListener('pointercancel', () => (tl = null));
  $('eu-tl-in').addEventListener('click', () => { tlZoom = Math.min(16, tlZoom * 2); layoutTimeline(); keepCursorVisible(); });
  $('eu-tl-out').addEventListener('click', () => { tlZoom = Math.max(1, tlZoom / 2); layoutTimeline(); keepCursorVisible(); });

  /* ---------- 状态 ---------- */
  let year = C.start, sel = -1, periodIdx = -2;
  const periodAt = (y) => { for (let i = PERIODS.length - 1; i >= 0; i--) if (PERIODS[i].from <= y && y <= PERIODS[i].to) return i; return -1; };
  // 事件所属时期：可用 per 字段指定（例如1815年的滑铁卢归入拿破仑时代）
  const perIdx = (e) => (e.per ? PERIODS.findIndex((p) => p.zh === e.per) : -1);
  const evPer = (e) => { const k = perIdx(e); return k >= 0 ? k : periodAt(e.year); };
  const evPerEnd = (e) => { const k = perIdx(e); return k >= 0 ? k : periodAt(evEnd(e)); };

  function setYear(y, keepSel) {
    y = Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(y)));
    if (y === 0) y = year < 0 ? 1 : -1;
    year = y;
    $('year-text').textContent = HX.fmtYear(y);
    $('tl-cursor-eu').style.left = xOf(y) + 'px';
    const pi = periodAt(y);
    if (pi !== periodIdx) {
      periodIdx = pi;
      const p = PERIODS[pi];
      segEls.forEach((el, i) => el.classList.toggle('current', i === pi));
      $('dynasty-badge').hidden = !p;
      if (p) { $('dynasty-badge').textContent = pName(p); $('dynasty-badge').style.background = p.color; }
      $('eu-period').textContent = p ? pName(p) : '—';
      $('eu-period-range').textContent = p ? HX.fmtYear(p.from) + ' — ' + HX.fmtYear(p.to) : '';
      $('eu-period-sum').textContent = p ? T(p, 'Sum') : '';
      drawPeople(p);
      drawList();
    }
    drawBorders(y);
    // 事件显示规则：发生之后才出现，并一直显示到所在时期结束
    EVENTS.forEach((ev, i) => {
      const vis = y >= evStart(ev) && (y <= evEnd(ev) || periodAt(y) === evPerEnd(ev));
      const m = markers[i];
      m.visible = vis;
      m.g.style.display = vis ? '' : 'none';
      m.g.classList.toggle('active', vis && y <= evEnd(ev) + 12);
      m.g.classList.toggle('selected', i === sel);
      evEls[i].tick.classList.toggle('reached', y >= ev.year);
      evEls[i].tick.classList.toggle('selected', i === sel);
      evEls[i].label.classList.toggle('selected', i === sel);
    });
    if (!keepSel && sel >= 0) {
      const ev = EVENTS[sel];
      if (y < evStart(ev) || y > evEnd(ev) + 12) { sel = -1; $('eu-ev-card').hidden = true; setYear(y, true); return; }
    }
    markList();
    sizeAll();
  }

  function drawPeople(p) {
    HX.drawPeopleChips($('eu-people'), $('eu-people-box'), (p && (C.people || {})[p.zh]) || []);
  }
  function drawList() {
    const list = $('eu-list'); list.textContent = '';
    const p = PERIODS[periodIdx];
    const items = p ? EVENTS.map((e, i) => [e, i]).filter(([e]) => evPer(e) === periodIdx) : [];
    $('eu-list-card').hidden = !items.length;
    for (const [e, i] of items) {
      const li = document.createElement('li'); li.dataset.ev = i;
      const yy = document.createElement('span'); yy.className = 'y'; yy.textContent = HX.fmtShort(e.year);
      const tx = document.createElement('span'); tx.textContent = eName(e);
      li.append(yy, tx); li.addEventListener('click', () => selectEvent(i));
      list.appendChild(li);
    }
  }
  function markList() {
    for (const li of $('eu-list').children) {
      const i = +li.dataset.ev;
      li.classList.toggle('selected', i === sel);
      li.classList.toggle('future', EVENTS[i].year > year);
    }
  }

  function selectEvent(i) {
    stopPlay();
    sel = i;
    const ev = EVENTS[i];
    setYear(ev.year, true);
    $('eu-ev-card').hidden = false;
    $('eu-ev-kicker').textContent = HX.ui('major')(i + 1, EVENTS.length);
    $('eu-ev-name').textContent = eName(ev);
    const when = evEnd(ev) !== ev.year ? HX.fmtShort(ev.year) + '—' + HX.fmtShort(evEnd(ev)) + (en() ? '' : ' 年') : HX.fmtYear(ev.year);
    $('eu-ev-meta').textContent = when + ' · ' + T(ev, 'Place');
    $('eu-ev-desc').textContent = T(ev, 'Desc');
    const wk = $('eu-ev-wiki'); wk.href = HX.wikiUrl(ev.zh, ev.en); wk.textContent = HX.ui('wiki');
    $('eu-ev-prev').disabled = i === 0; $('eu-ev-next').disabled = i === EVENTS.length - 1;
    keepCursorVisible(); ensureVisible(ev.coord); sizeAll();
    $('panel-eu').scrollTop = 0;
  }
  $('eu-ev-prev').addEventListener('click', () => sel > 0 && selectEvent(sel - 1));
  $('eu-ev-next').addEventListener('click', () => sel < EVENTS.length - 1 && selectEvent(sel + 1));
  $('eu-year-input').addEventListener('change', (e) => {
    const v = parseInt(e.target.value, 10);
    if (!isNaN(v)) { stopPlay(); setYear(v); keepCursorVisible(); }
    e.target.value = '';
  });

  /* ---------- 播放 ---------- */
  let playing = false, last = 0, acc = 0;
  function frame(t) {
    if (!playing) return;
    const dt = last ? (t - last) / 1000 : 0; last = t; acc += dt * +$('eu-speed').value;
    if (acc >= 1) {
      const step = Math.floor(acc); acc -= step;
      let ny = year + step; if (year < 0 && ny >= 0) ny += 1;
      setYear(ny); keepCursorVisible();
      if (year >= MAX_YEAR) { stopPlay(); return; }
    }
    requestAnimationFrame(frame);
  }
  function stopPlay() { playing = false; $('eu-play').textContent = '▶'; }
  $('eu-play').addEventListener('click', () => {
    if (playing) return stopPlay();
    if (year >= MAX_YEAR) setYear(MIN_YEAR);
    playing = true; last = 0; acc = 0; $('eu-play').textContent = '❚❚'; requestAnimationFrame(frame);
  });
  document.addEventListener('keydown', (e) => {
    if (document.body.dataset.view !== KEY || /INPUT|SELECT/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); stopPlay();
      const step = (e.shiftKey ? 10 : 1) * (e.key === 'ArrowRight' ? 1 : -1);
      let ny = year + step; if ((year < 0) !== (ny < 0) || ny === 0) ny += step > 0 ? 1 : -1;
      setYear(ny); keepCursorVisible();
    }
  });

  /* ---------- 语言切换后刷新 ---------- */
  function refreshAll() {
    markers.forEach((m, i) => { m.t.textContent = eName(EVENTS[i]); m.tip.textContent = eName(EVENTS[i]) + ' (' + HX.fmtShort(EVENTS[i].year) + ')'; });
    $('eu-year-input').placeholder = String(year);
    curSnap = null; periodIdx = -2;
    layoutTimeline();
    setYear(year, true);
    if (sel >= 0) selectEvent(sel);
  }
  window.addEventListener('resize', () => { if (document.body.dataset.view === KEY && built) { applyView(); layoutTimeline(); } });
  return {
    key: KEY,
    show() { if (!built) build(); applyView(); layoutTimeline(); refreshAll(); keepCursorVisible(); },
    hide: () => stopPlay(),
    gotoEvent(e) { const i = EVENTS.indexOf(e); if (i >= 0) selectEvent(i); },
    gotoYear(y) { stopPlay(); sel = -1; $('eu-ev-card').hidden = true; setYear(y); keepCursorVisible(); },
    refresh() { if (built) { refreshAll(); $('dynasty-badge').hidden = periodIdx < 0; } },
  };
};
