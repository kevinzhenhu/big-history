/* 历·史 · 主程序（原生 JavaScript，无需任何框架） */
(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const DYN = window.DYNASTIES;
  const EVENTS = window.MAJOR_EVENTS.slice().sort((a, b) => a.year - b.year);
  const SNAPS = window.ATLAS_SNAPSHOTS || {};
  const PERIODS = (window.JIANGSHAN_PERIODS || []).filter((p) => p.phases.length);
  const MILESTONES = (window.JIANGSHAN_PERIODS || [])
    .flatMap((p) => p.milestones)
    .sort((a, b) => a.year - b.year);
  const MIN_YEAR = DYN[0].from;
  const MAX_YEAR = DYN[DYN.length - 1].to;

  const $ = (id) => document.getElementById(id);
  const svgEl = (tag, attrs) => {
    const el = document.createElementNS(SVG_NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  };
  /* ================= 中英文 ================= */
  let LANG = 'zh';
  try { LANG = localStorage.getItem('hx-lang') === 'en' ? 'en' : 'zh'; } catch (_) { /* 无本地存储 */ }
  const EN = window.EN_TEXT || { dynasties: {}, events: {}, neighbors: {}, provinces: {} };
  const JEN = window.JIANGSHAN_EN || { titles: {}, captions: {}, overviews: {}, milestones: {} };
  const isEn = () => LANG === 'en';
  const UI = {
    zh: { brand: '历·史', appInstall: '安装桌面应用', appOpen: '打开桌面应用', tabCn: '华夏', tabEu: '欧洲', euCur: '当前时期', euSnap: '疆域图年代', euPeople: '关键人物', wiki: '维基百科 ↗', minorEv: (i, n) => '大事件 · 第 ' + i + ' / ' + n + ' 件', tabAm: '北美', tabChron: '大事年表', tabSea: '大航海', tabLit: '文人墨客', subMap: '疆域地图', subLit: '中国文人的人生行迹与作品', subSea: '世界航海地图 · 1431 → 1836', subAm: '北美历史地图', subChron: '中国 · 欧洲 · 北美 大事对照', chYear: '年份', chCn: '中国', chEu: '欧洲', chAm: '北美', chOnly: '只显示有大事的年份', chMajor: '只看重大事件', chHint: '点任意事件可跳到对应地图', euList: '本时期大事', euGap: '—', rowPeriod: '时期', subEu: '欧洲及地中海历史地图', sub: '中国历史地图 · 夏 → 今', about: '关于', borders: '历代疆域', prov: '现代省界', ms: '阶段事件', cities: '古城',
      cur: '当前朝代', phase: '疆域阶段', msTitle: '本阶段大事', prev: '‹ 上一件大事', next: '下一件大事 ›',
      speed: '速度', slow: '慢', mid: '中', fast: '快', jump: '跳到', yr: '年', tl: '时间轴',
      hint: '点击或拖动任意一根轴都能选年份 · ←→ 键逐年移动', rowYear: '年份', rowDyn: '朝代', rowEv: '大事件',
      capital: '都城：', gap: '政权更替', gapLong: '政权更替时期', stage: '阶段事件', major: (i, n) => '重大事件 · 第 ' + i + ' / ' + n + ' 件',
      noBorders: '先秦（前 403 年以前）暂无疆域数据，底图为现代中国', today: '今', ce: '公元', inputPh: '如 -221 或 1368',
      about1: '历·史：按年份浏览中国、欧洲、北美与世界历史的地图。',
      about2: '地图上的历代边界为示意，并非精确的测绘边界。',
      about3: '版本 1.0 · 2026 年 12 月 20 日发布\n开发者：Kevin Hu（胡祯）',
      about4: '© 2026 Kevin Hu（胡祯）著作权所有 · 转载或分享请注明出处' },
    en: { brand: 'The Big History', appInstall: 'Install app', appOpen: 'Open app', tabCn: 'China', tabEu: 'Europe', euCur: 'Current period', euSnap: 'Border map', euPeople: 'Key figures', wiki: 'Wikipedia ↗', minorEv: (i, n) => 'Event · ' + i + ' of ' + n, tabAm: 'North America', tabChron: 'Chronicle', tabSea: 'Voyages', tabLit: 'Literati', subMap: 'Historical map', subLit: 'Life journeys and works of Chinese writers', subSea: 'Voyages of Discovery · 1431 → 1836', subAm: 'Historical Atlas of North America', subChron: 'China · Europe · North America side by side', chYear: 'Year', chCn: 'China', chEu: 'Europe', chAm: 'North America', chOnly: 'Only years with events', chMajor: 'Major events only', chHint: 'Click any event to open it on the map', euList: 'Events in this period', euGap: '—', rowPeriod: 'Period', subEu: 'Historical Atlas of Europe & the Mediterranean', sub: 'Historical Atlas of China · Xia → Today', about: 'About', borders: 'Historical borders', prov: 'Modern provinces', ms: 'Stage events', cities: 'Old cities',
      cur: 'Current dynasty', phase: 'Border stage', msTitle: 'Events in this stage', prev: '‹ Previous', next: 'Next ›',
      speed: 'Speed', slow: 'Slow', mid: 'Medium', fast: 'Fast', jump: 'Go to', yr: '', tl: 'Timeline',
      hint: 'Click or drag any row to pick a year · ← → to step', rowYear: 'Year', rowDyn: 'Dynasty', rowEv: 'Events',
      capital: 'Capital: ', gap: 'Transition', gapLong: 'Transition period', stage: 'Stage event', major: (i, n) => 'Major event · ' + i + ' / ' + n,
      noBorders: 'No border data before 403 BCE; showing modern China as a base map', today: 'Today', ce: 'BCE | CE', inputPh: 'e.g. -221 or 1368',
      about1: 'The Big History: maps for browsing the history of China, Europe, North America and the world, year by year.',
      about2: 'Historical borders are schematic, not surveyed.',
      about3: 'Version 1.0 · Released 20 December 2026\nDeveloper: Kevin Hu (胡祯)',
      about4: '© 2026 Kevin Hu. Please credit the source when sharing.' }
  };
  const ui = (k) => UI[LANG][k];
  const tr = (zh) => (isEn() ? EN.neighbors[zh] || JEN.titles[zh] || EN.provinces[zh] || zh : zh);
  const dE = (d) => (isEn() && EN.dynasties[d.name]) || null;
  const dynName = (d) => (dE(d) ? dE(d).name : d.name);
  const dynShort = (d) => (dE(d) ? dE(d).short : SHORT[d.name] || d.name);
  const dynSummary = (d) => (dE(d) ? dE(d).summary : d.summary);
  const dynCaps = (d) => d.capitals.map((c, i) => (dE(d) && dE(d).capitals[i]) || c.name);
  const eE = (ev) => (isEn() && EN.events[ev.name]) || null;
  const evName = (ev) => (eE(ev) ? eE(ev).name : ev.name);
  const evPlace = (ev) => (eE(ev) ? eE(ev).place : ev.place);
  const evDesc = (ev) => (eE(ev) ? eE(ev).desc : ev.desc);
  // 维基百科链接：用搜索地址，名字正好是条目名时会直接打开条目
  const wikiUrl = (zh, en) => (isEn()
    ? 'https://en.wikipedia.org/wiki/Special:Search?search=' + encodeURIComponent(en || zh)
    : 'https://zh.wikipedia.org/zh-cn/Special:Search?search=' + encodeURIComponent(zh));
  const evEnName = (ev) => (EN.events[ev.name] ? EN.events[ev.name].name : ev.name);
  function setWiki(a, zh, en) { if (!a) return; a.hidden = !zh; if (zh) { a.href = wikiUrl(zh, en); a.textContent = ui('wiki'); } }
  // 关键人物：点名字在网站里弹出照片和简介，传记链接到维基百科
  let pop = null;
  function closePerson() { if (pop) { pop.remove(); pop = null; } }
  function openPerson(x, anchor) {
    closePerson();
    const info = (window.PEOPLE_INFO || {})[x.en] || {};
    pop = document.createElement('div'); pop.className = 'person-pop'; pop.setAttribute('role', 'dialog');
    const close = document.createElement('button'); close.className = 'pp-x'; close.textContent = '×'; close.setAttribute('aria-label', isEn() ? 'Close' : '关闭');
    close.addEventListener('click', closePerson);
    const ph = document.createElement('div'); ph.className = 'pp-photo';
    if (info.i !== undefined) { ph.classList.add('sprite'); ph.style.backgroundPosition = (-(info.i % 20) * 96) + 'px ' + (-Math.floor(info.i / 20) * 120) + 'px'; ph.setAttribute('role', 'img'); ph.setAttribute('aria-label', isEn() ? x.en : x.zh); }
    else { ph.classList.add('none'); ph.textContent = (isEn() ? x.en : x.zh).slice(0, 1); }
    const body = document.createElement('div'); body.className = 'pp-body';
    const h = document.createElement('div'); h.className = 'pp-name'; h.textContent = isEn() ? x.en : x.zh;
    const h2 = document.createElement('div'); h2.className = 'pp-alt'; h2.textContent = isEn() ? x.zh : x.en;
    const d = document.createElement('p'); d.className = 'pp-desc'; d.textContent = (isEn() ? info.ed : (info.zd || info.ed)) || '';
    const a = document.createElement('a'); a.className = 'wiki-link'; a.target = '_blank'; a.rel = 'noopener';
    a.href = isEn() ? (info.et ? 'https://en.wikipedia.org/wiki/' + encodeURIComponent(info.et.replace(/ /g, '_')) : wikiUrl(x.zh, x.en))
      : (info.zt ? 'https://zh.wikipedia.org/zh-cn/' + encodeURIComponent(info.zt.replace(/ /g, '_')) : wikiUrl(x.zh, x.en));
    a.textContent = isEn() ? 'Read the biography on Wikipedia ↗' : '在维基百科阅读传记 ↗';
    body.append(h, h2, d, a);
    pop.append(close, ph, body);
    document.body.appendChild(pop);
    const r = anchor.getBoundingClientRect(), pw = pop.offsetWidth, phh = pop.offsetHeight;
    let left = Math.min(window.innerWidth - pw - 10, Math.max(10, r.left + r.width / 2 - pw / 2));
    let top = r.bottom + 8; if (top + phh > window.innerHeight - 10) top = Math.max(10, r.top - phh - 8);
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
  }
  document.addEventListener('pointerdown', (e) => { if (pop && !pop.contains(e.target) && !e.target.closest('.person')) closePerson(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePerson(); });
  function drawPeopleChips(box, wrap, list) {
    box.textContent = '';
    wrap.hidden = !list || !list.length;
    for (const x of list || []) {
      const info = (window.PEOPLE_INFO || {})[x.en];
      const a = document.createElement('button'); a.type = 'button'; a.className = 'person';
      a.textContent = isEn() ? x.en : x.zh;
      a.addEventListener('click', (e) => { e.stopPropagation(); if (pop && pop.dataset.who === x.en) { closePerson(); return; } openPerson(x, a); pop.dataset.who = x.en; });
      box.appendChild(a);
    }
  }
  // 时期/朝代色条太窄、放不下全名时，把全名挂在色条下方的一条细轨道上（名字绝不截断）
  function placeCallouts(inner, items) {
    inner.querySelectorAll('.per-callout').forEach((n) => n.remove());
    let lastEnd = -Infinity;
    items.sort((a, b) => a.center - b.center);
    for (const it of items) {
      const w = textW(it.text, 11.5) + 12;
      const x0 = Math.max(it.center - w / 2, lastEnd + 4);
      lastEnd = x0 + w;
      const c = document.createElement('div'); c.className = 'per-callout';
      c.textContent = it.text; c.title = it.title || it.text;
      c.style.left = x0 + 'px'; c.style.borderColor = it.color || '#9fb3b5';
      if (Math.abs(x0 + w / 2 - it.center) > 2) { c.classList.add('shifted'); c.style.setProperty('--tx', (it.center - x0) + 'px'); }
      c.addEventListener('pointerdown', (e) => { e.stopPropagation(); it.go(); });
      inner.appendChild(c);
    }
  }
  const msHead = (m) => (isEn() && JEN.milestones[m.k] ? JEN.milestones[m.k][0] : m.headline);
  const msSite = (m) => (isEn() && JEN.milestones[m.k] ? JEN.milestones[m.k][1] : m.site);
  const textW = (str, fs) => { let w = 0; for (const ch of str) w += ch.charCodeAt(0) > 0x2e80 ? fs : fs * 0.56; return w; };
  const fmtYear = (y) => isEn() ? (y < 0 ? -y + ' BCE' : 'AD ' + y) : (y < 0 ? '公元前 ' + -y + ' 年' : '公元 ' + y + ' 年');
  const fmtShort = (y) => isEn() ? (y < 0 ? -y + ' BCE' : String(y)) : (y < 0 ? '前' + -y : String(y));
  const SHORT = { '东晋十六国': '东晋', '五代十国': '五代', '中华民国': '民国', '中华人民共和国': '中国' };
  const evStart = (e) => (e.startYear != null ? e.startYear : e.year);
  const evEnd = (e) => (e.endYear != null ? e.endYear : e.year);

  /* ================= 地图投影（阿尔伯斯等积圆锥投影） ================= */
  const D2R = Math.PI / 180;
  const proj = (() => {
    const p1 = 25 * D2R, p2 = 47 * D2R, lon0 = 105 * D2R, S = 1000;
    const n = (Math.sin(p1) + Math.sin(p2)) / 2;
    const C = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1);
    const rho0 = Math.sqrt(C) / n;
    return ([lon, lat]) => {
      const rho = Math.sqrt(Math.max(0, C - 2 * n * Math.sin(lat * D2R))) / n;
      const th = n * (lon * D2R - lon0);
      return [S * rho * Math.sin(th), -S * (rho0 - rho * Math.cos(th))];
    };
  })();
  const ringPath = (ring) => {
    let d = '';
    for (let i = 0; i < ring.length; i++) {
      const [x, y] = proj(ring[i]);
      d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
    }
    return d + 'Z';
  };
  const pathCache = new WeakMap();
  function shapePath(shape) {
    if (!shape) return '';
    let d = pathCache.get(shape);
    if (d != null) return d;
    const c = shape.coordinates;
    const polys = shape.type === 'Polygon' ? [c] : c;
    d = polys.map((p) => p.map(ringPath).join('')).join('');
    pathCache.set(shape, d);
    return d;
  }

  /* ================= 底图 ================= */
  const svg = $('map');
  const bbox = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const provTitles = [];
  (function drawBase() {
    // 周边国家（现代）
    for (const f of SNAPS.neighbors || []) {
      const p = svgEl('path', { d: shapePath(f.shape), class: 'world' });
      $('layer-world').appendChild(p);
    }
    // 现代中国陆地 + 省界虚线
    for (const prov of window.CHINA_PROVINCES) {
      let d = '';
      for (const poly of prov.p) for (const ring of poly) {
        for (const pt of ring) {
          const [x, y] = proj(pt);
          if (x < bbox.x0) bbox.x0 = x; if (x > bbox.x1) bbox.x1 = x;
          if (y < bbox.y0) bbox.y0 = y; if (y > bbox.y1) bbox.y1 = y;
        }
        d += ringPath(ring);
      }
      const land = svgEl('path', { d, class: 'land' });
      const t = svgEl('title', {}); t.dataset.prov = prov.n; land.appendChild(t);
      $('layer-land').appendChild(land);
      $('layer-prov-lines').appendChild(svgEl('path', { d, class: 'prov-line' }));
      provTitles.push(t);
    }
  })();

  /* ================= 缩放与拖动 ================= */
  const PAD = 40;
  const home = { x: bbox.x0 - PAD, y: bbox.y0 - PAD, w: bbox.x1 - bbox.x0 + 2 * PAD, h: bbox.y1 - bbox.y0 + 2 * PAD };
  const view = Object.assign({}, home);
  let K = 1; // 每个屏幕像素对应多少地图单位

  function computeK() {
    const r = svg.getBoundingClientRect();
    K = Math.max(view.w / (r.width || 1), view.h / (r.height || 1)) || 1;
  }
  // 让文字和圆点在缩放时保持同样的屏幕大小
  // 只在值真的变化时才写属性，避免每走一年都让浏览器重新排版所有文字
  const setA = (el, k, v) => { v = String(v); if (el.getAttribute(k) !== v) el.setAttribute(k, v); };
  const setSW = (el, v) => { if (el.style.strokeWidth !== v) el.style.strokeWidth = v; };
  function sizeAll() {
    for (const t of svg.querySelectorAll('[data-fs]')) {
      setA(t, 'font-size', +t.dataset.fs * K);
      setSW(t, 3 * K + 'px');
      if (t.dataset.dx != null) setA(t, 'x', +t.dataset.x + +t.dataset.dx * K);
      if (t.dataset.dy != null) setA(t, 'y', +t.dataset.y + +t.dataset.dy * K);
    }
    for (const c of svg.querySelectorAll('[data-r]')) setA(c, 'r', +c.dataset.r * K);
    for (const r of svg.querySelectorAll('rect[data-s]')) {
      const s = +r.dataset.s * K;
      setA(r, 'x', +r.dataset.x - s / 2); setA(r, 'y', +r.dataset.y - s / 2);
      setA(r, 'width', s); setA(r, 'height', s);
    }
    layoutEventLabels();
  }
  function applyView() {
    svg.setAttribute('viewBox', [view.x, view.y, view.w, view.h].map((v) => v.toFixed(2)).join(' '));
    computeK();
    sizeAll();
  }
  function zoomAt(factor, cx, cy) {
    const nw = Math.min(home.w * 2, Math.max(home.w / 14, view.w * factor));
    const f = nw / view.w;
    view.x = cx - (cx - view.x) * f;
    view.y = cy - (cy - view.y) * f;
    view.w *= f; view.h *= f;
    applyView();
  }
  function clientToSvg(clientX, clientY) {
    const pt = svg.createSVGPoint(); pt.x = clientX; pt.y = clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }
  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    const p = clientToSvg(e.clientX, e.clientY);
    zoomAt(e.deltaY > 0 ? 1.15 : 1 / 1.15, p.x, p.y);
  }, { passive: false });
  let drag = null;
  svg.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.ev-marker, .ms')) return;
    drag = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false };
    svg.setPointerCapture(e.pointerId); svg.classList.add('dragging');
  });
  svg.addEventListener('pointermove', (e) => {
    if (!drag) return;
    view.x = drag.vx - (e.clientX - drag.x) * K;
    view.y = drag.vy - (e.clientY - drag.y) * K;
    svg.setAttribute('viewBox', [view.x, view.y, view.w, view.h].join(' '));
  });
  const endDrag = () => { drag = null; svg.classList.remove('dragging'); };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);
  if (window.MOB) MOB.pinch(svg, { zoomAt, cancel: endDrag, shift: (dx, dy) => { view.x += dx; view.y += dy; applyView(); } });
  const center = () => ({ x: view.x + view.w / 2, y: view.y + view.h / 2 });
  $('zoom-in').addEventListener('click', () => { const c = center(); zoomAt(1 / 1.4, c.x, c.y); });
  $('zoom-out').addEventListener('click', () => { const c = center(); zoomAt(1.4, c.x, c.y); });
  $('zoom-reset').addEventListener('click', () => { Object.assign(view, home); applyView(); });
  function ensureVisible(coord) {
    const [x, y] = proj(coord);
    const m = 0.12;
    const cov = window.MOB ? MOB.covered(svg) : 0;  // 手机：下面一截被卡片挡住
    if (x < view.x + view.w * m || x > view.x + view.w * (1 - m) || y < view.y + view.h * m || y > view.y + view.h * (1 - m - cov)) {
      view.x = x - view.w / 2; view.y = y - view.h * (1 - cov) / 2; applyView();
    }
  }

  /* ================= 图层开关 ================= */
  const toggle = (id, layers) => {
    const apply = () => layers.forEach((l) => ($(l).style.display = $(id).checked ? '' : 'none'));
    $(id).addEventListener('change', apply); apply();
  };
  toggle('tg-borders', ['layer-borders', 'layer-border-labels', 'layer-nb-labels']);
  toggle('tg-prov', ['layer-prov-lines']);
  toggle('tg-ms', ['layer-milestones']);
  toggle('tg-city', ['layer-cities']);

  /* ================= 历代疆域 ================= */
  const RIVAL_COLORS = ['#7fb3d5', '#e3b448', '#8fbf6a', '#c98b5b', '#a98bd1', '#e07a8a', '#5fbfb0',
    '#f0a07a', '#8fa9c9', '#d4a5b0', '#a9c15f', '#d9a05b', '#9cc5b0', '#c48fc0', '#e6c08a'];
  const colorOf = (title) => {
    let h = 0;
    for (const ch of title || '') h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return RIVAL_COLORS[h % RIVAL_COLORS.length];
  };

  function periodAt(y) {
    for (let i = PERIODS.length - 1; i >= 0; i--) {
      const p = PERIODS[i];
      if (p.from <= y && y <= p.to) {
        let start = p.from;
        for (const ph of p.phases) {
          if (y <= ph.until) return { period: p, phase: ph, start, end: ph.until };
          start = ph.until + 1;
        }
        const last = p.phases[p.phases.length - 1];
        return { period: p, phase: last, start, end: p.to };
      }
    }
    return null;
  }

  let currentSnap = null;
  function drawBorders(info, dyn) {
    const key = info ? info.phase.snap : null;
    const isPRC = !info && dyn && dyn.from >= 1949;
    svg.classList.toggle('prc', isPRC);
    if (key === currentSnap && !(dyn && dyn._recolor)) return;
    currentSnap = key;
    const gB = $('layer-borders'), gL = $('layer-border-labels');
    gB.textContent = ''; gL.textContent = '';
    const snap = key && SNAPS[key];
    if (!snap) return;
    const order = { neighbor: 0, protectorate: 1, rival: 2, main: 3 };
    const pols = snap.polities.slice().sort((a, b) => (order[a.role] || 0) - (order[b.role] || 0));
    for (const f of pols) {
      const role = f.role || 'neighbor';
      const fill = role === 'main' || role === 'protectorate' ? (dyn ? dyn.color : '#d9472b') : colorOf(f.title);
      const p = svgEl('path', { d: shapePath(f.shape), class: 'polity ' + role, fill, 'fill-rule': 'evenodd' });
      const t = svgEl('title', {}); t.textContent = tr(f.title); p.appendChild(t);
      gB.appendChild(p);
      if (f.anchor && f.title) {
        const [x, y] = proj(f.anchor);
        const fs = role === 'main' ? 17 : role === 'neighbor' ? 11 : 13;
        const lb = svgEl('text', { x, y, class: 'b-label ' + role });
        lb.dataset.fs = fs; lb.dataset.x = x; lb.dataset.y = y;
        lb.textContent = tr(f.title);
        lb.dataset.nk = f.title; lb.dataset.nt = 'cn';
        gL.appendChild(lb);
      }
    }
  }

  /* ================= 周边国家名称（随年代变化） ================= */
  const NB = window.NEIGHBOR_NAMES || [];
  function inRing(pt, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }
  function inShape(pt, shape) {
    if (!shape) return false;
    const polys = shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates;
    return polys.some((p) => inRing(pt, p[0]) && !p.slice(1).some((h) => inRing(pt, h)));
  }
  let nbKey = null;
  function drawNeighborNames(y, info) {
    const snap = info && SNAPS[info.phase.snap];
    const items = [];
    if (y >= 1949) {
      for (const f of SNAPS.neighbors || []) if (f.anchor) items.push({ coord: f.anchor, name: f.title });
    }
    for (const r of NB) {
      const hit = r.names.find((n) => n[0] <= y && y <= n[1]);
      if (!hit) continue;
      if (snap && snap.polities.some((f) => f.title && inShape(r.coord, f.shape))) continue;
      items.push({ coord: r.coord, name: hit[2] });
    }
    const key = LANG + items.map((i) => i.name).join('|');
    if (key === nbKey) return;
    nbKey = key;
    const g = $('layer-nb-labels');
    g.textContent = '';
    for (const it of items) {
      const [x, yy] = proj(it.coord);
      const t = svgEl('text', { x, y: yy, class: 'nb-label' });
      Object.assign(t.dataset, { fs: 12.5, x, y: yy });
      t.textContent = tr(it.name);
      t.dataset.nk = it.name; t.dataset.nt = 'cn';
      g.appendChild(t);
    }
  }

  /* ================= 都城 ================= */
  function drawCapitals(dyn) {
    const g = $('layer-capitals');
    g.textContent = '';
    if (!dyn) return;
    const names = dynCaps(dyn);
    for (const [ci, c] of dyn.capitals.entries()) {
      const [x, y] = proj(c.coord);
      const dot = svgEl('circle', { class: 'capital-dot', cx: x, cy: y, r: 5 });
      dot.dataset.r = 5;
      g.appendChild(dot);
      const t = svgEl('text', { class: 'capital-label', x, y });
      Object.assign(t.dataset, { fs: 13, x, y, dx: -8, dy: -7 });
      t.textContent = '★ ' + names[ci];
      const k = cityNear(c.coord);
      if (k >= 0) { t.dataset.ci = k; t.dataset.cn = names[ci]; }
      g.appendChild(t);
    }
  }

  /* ================= 古城（按年份显示当时的名称，点一下显示今天的地名） ================= */
  const CITIES = window.LIT_CITIES || [];
  function cityNear(coord, max = 0.6) {
    let best = -1, bd = max;
    CITIES.forEach((c, i) => { const d = Math.hypot(c[0] - coord[0], c[1] - coord[1]); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  let cityKey = null;
  function drawCities(y, dyn) {
    const caps = dyn ? dyn.capitals.map((c) => c.coord) : [];
    const shown = [];
    CITIES.forEach((c, i) => {
      const hit = c[2].find((n) => n[0] <= y && y <= n[1]);
      if (hit && !caps.some((p) => Math.hypot(p[0] - c[0], p[1] - c[1]) < 0.6)) shown.push([i, hit]);
    });
    const key = (isEn() ? 'e' : 'z') + shown.map(([i, h]) => i + h[2]).join();
    if (key === cityKey) return;
    cityKey = key;
    const g = $('layer-cities'); g.textContent = '';
    for (const [i, hit] of shown) {
      const [x, yy] = proj([CITIES[i][0], CITIES[i][1]]);
      const dot = svgEl('circle', { class: 'city-dot', cx: x, cy: yy }); dot.dataset.r = 2.6;
      const t = svgEl('text', { class: 'city-label', x, y: yy });
      Object.assign(t.dataset, { fs: 11.5, x, y: yy, dx: 5, dy: -4, ci: i });
      t.textContent = isEn() ? hit[3] : hit[2];
      t.dataset.cn = t.textContent;
      g.append(dot, t);
    }
    sizeAll();
  }

  /* ================= 重大事件（地图上始终显示） ================= */
  const markers = EVENTS.map((ev, i) => {
    const [x, y] = proj(ev.coord);
    const g = svgEl('g', { class: 'ev-marker' + (ev.t === 2 ? ' minor' : '') });
    const ring = svgEl('circle', { class: 'ring', cx: x, cy: y }); ring.dataset.r = 7;
    const dot = svgEl('circle', { class: 'dot', cx: x, cy: y }); dot.dataset.r = ev.t === 2 ? 5.5 : 7;
    const core = svgEl('circle', { class: 'core', cx: x, cy: y }); core.dataset.r = 2.6;
    const t = svgEl('text', { x, y });
    Object.assign(t.dataset, { fs: 13, x, y });
    const tip = svgEl('title', {});
    g.append(ring, dot, core, t, tip);
    g.addEventListener('click', (e) => { e.stopPropagation(); selectEvent(i); });
    $('layer-events').appendChild(g);
    return { g, t, tip, x, y };
  });

  // 事件名称自动避让：先放重要的，放不下的换个方向，仍放不下就只显示圆点
  function layoutEventLabels() {
    // 所有圆点本身也算障碍物，文字不压在圆点上
    const placed = markers.filter((m) => m.visible).map((m) => [m.x - 8 * K, m.y - 8 * K, m.x + 8 * K, m.y + 8 * K]);
    for (const t of document.querySelectorAll('.capital-label')) {
      const x = +t.dataset.x, y = +t.dataset.y, w = (textW(t.textContent, 13) + 10) * K;
      placed.push([x - w, y - 22 * K, x + 6 * K, y + 6 * K]);
    }
    const order = markers.map((m, i) => i).filter((i) => markers[i].visible).sort((a, b) => prio(b) - prio(a));
    for (const i of order) {
      const m = markers[i];
      const big = i === state.selected || m.g.classList.contains('active');
      const fs = big ? 14 : 12;
      m.t.dataset.fs = fs; setA(m.t, 'font-size', fs * K);
      const w = textW(evName(EVENTS[i]), fs) * K, h = fs * 1.1 * K, gap = 10 * K;
      const cands = [
        [m.x + gap, m.y + h * 0.35, 'start', [m.x + gap, m.y - h / 2]],
        [m.x - gap, m.y + h * 0.35, 'end', [m.x - gap - w, m.y - h / 2]],
        [m.x, m.y - gap, 'middle', [m.x - w / 2, m.y - gap - h]],
        [m.x, m.y + gap + h * 0.8, 'middle', [m.x - w / 2, m.y + gap]],
      ];
      let ok = null;
      for (const c of cands) {
        const [bx, by] = c[3];
        const box = [bx, by, bx + w, by + h];
        if (!placed.some((p) => box !== p && box[0] < p[2] && box[2] > p[0] && box[1] < p[3] && box[3] > p[1])) { ok = c; placed.push(box); break; }
      }
      if (ok) {
        setA(m.t, 'x', ok[0]); setA(m.t, 'y', ok[1]);
        setA(m.t, 'text-anchor', ok[2]); m.t.style.display = '';
      } else m.t.style.display = 'none';
    }
    // 古城名字：和上面已放好的文字重叠就先藏起来（放大地图后会再出现）
    for (const t of document.querySelectorAll('.city-label')) {
      const x = +t.dataset.x + 5 * K, y = +t.dataset.y - 4 * K, w = textW(t.textContent, 11.5) * K, h = 12 * K;
      const box = [x, y - h, x + w, y + 2 * K];
      const hit = placed.some((p) => box[0] < p[2] && box[2] > p[0] && box[1] < p[3] && box[3] > p[1]);
      t.style.display = hit ? 'none' : '';
      if (!hit) placed.push(box);
    }
  }
  const prio = (i) => (i === state.selected ? 3 : markers[i].g.classList.contains('active') ? 2 : 0) - Math.abs(EVENTS[i].year - state.year) / 1e5;

  /* ================= 阶段事件（来自江山时序） ================= */
  let msShown = [];
  let msSelected = null;
  function drawMilestones(info) {
    const g = $('layer-milestones');
    g.textContent = '';
    const list = $('ms-list');
    list.textContent = '';
    msShown = info ? MILESTONES.filter((m) => m.year >= info.start && m.year <= info.end) : [];
    $('ms-card').hidden = !msShown.length;
    $('ms-count').textContent = !msShown.length ? '' : isEn() ? '(' + fmtShort(info.start) + ' – ' + fmtShort(info.end) + ', ' + msShown.length + ')' : '（' + fmtShort(info.start) + '—' + fmtShort(info.end) + '，' + msShown.length + ' 件）';
    msShown.forEach((m, i) => {
      const [x, y] = proj(m.coord);
      const grp = svgEl('g', { class: 'ms' });
      const r = svgEl('rect', { transform: 'rotate(45 ' + x + ' ' + y + ')' });
      Object.assign(r.dataset, { s: 8, x, y });
      const tip = svgEl('title', {}); tip.textContent = fmtShort(m.year) + ' · ' + msHead(m);
      grp.append(r, tip);
      grp.addEventListener('click', (e) => { e.stopPropagation(); selectMilestone(m); });
      g.appendChild(grp);
      m._g = grp;
      const li = document.createElement('li');
      const yy = document.createElement('span'); yy.className = 'y'; yy.textContent = fmtShort(m.year);
      const tx = document.createElement('span'); tx.textContent = msHead(m);
      li.append(yy, tx);
      li.addEventListener('click', () => selectMilestone(m));
      m._li = li;
      list.appendChild(li);
    });
    markMilestones();
  }
  function markMilestones() {
    for (const m of msShown) {
      const sel = m === msSelected;
      m._g.classList.toggle('selected', sel);
      m._g.classList.toggle('near', Math.abs(m.year - state.year) <= 2);
      m._li.classList.toggle('selected', sel);
      m._li.classList.toggle('past', m.year < state.year);
    }
  }
  function selectMilestone(m) {
    stopPlay();
    msSelected = m;
    state.selected = -1;
    setYear(m.year, true);
    msSelected = MILESTONES.find((x) => x === m) || null;
    const head = msHead(m);
    const short = head.split(isEn() ? /[;:(]| — /: /[：:，,（(；;]/)[0].trim();
    const lim = isEn() ? 60 : 18;
    showCard({ kicker: ui('stage'), name: short.length <= lim ? short : short.slice(0, lim - 2) + '…', meta: fmtYear(m.year) + ' · ' + msSite(m), desc: head });
    $('panel').scrollTop = 0;
    markMilestones();
    highlightEventUI();
    ensureVisible(m.coord);
    keepCursorVisible();
  }

  /* ================= 时间轴 ================= */
  // 夏、商、西周时间长、事件少，压缩显示（占比 0.35）
  const SEGS = [{ from: MIN_YEAR, to: -770, w: 0.35 }, { from: -770, to: MAX_YEAR, w: 1 }];
  const TOTAL = SEGS.reduce((a, s) => a + (s.to - s.from) * s.w, 0);
  let W = 1000, tlZoom = 1;
  function xOf(y) {
    let u = 0;
    for (const s of SEGS) {
      if (y <= s.to) { u += (Math.max(y, s.from) - s.from) * s.w; break; }
      u += (s.to - s.from) * s.w;
    }
    return (u / TOTAL) * W;
  }
  function yearOf(x) {
    let u = (x / W) * TOTAL;
    for (const s of SEGS) {
      const len = (s.to - s.from) * s.w;
      if (u <= len) return s.from + u / s.w;
      u -= len;
    }
    return MAX_YEAR;
  }

  const inner = $('tl-inner'), scroller = $('tl-scroll');
  const dynSegs = DYN.map((d) => {
    const el = document.createElement('div');
    el.className = 'dyn-seg';
    el.style.background = d.color;
    $('tl-dynasties').appendChild(el);
    return el;
  });
  const evEls = EVENTS.map((ev, i) => {
    const tick = document.createElement('div'); tick.className = 'ev-tick';
    const stem = document.createElement('div'); stem.className = 'ev-stem';
    const label = document.createElement('div'); label.className = 'ev-label';
    tick.dataset.ev = label.dataset.ev = i;
    let span = null;
    if (evStart(ev) !== evEnd(ev)) { span = document.createElement('div'); span.className = 'ev-span'; }
    const box = $('tl-events');
    if (span) box.appendChild(span);
    box.append(stem, label, tick);
    return { tick, stem, label, span };
  });

  function layoutTimeline() {
    const keepYear = yearOf(scroller.scrollLeft + scroller.clientWidth / 2);
    W = Math.max(scroller.clientWidth - 24, 1300) * tlZoom;
    inner.style.width = W + 'px';
    // 朝代
    const callouts = [];
    DYN.forEach((d, i) => {
      const el = dynSegs[i];
      const left = xOf(d.from), width = Math.max(2, xOf(d.to) - left);
      el.style.left = left + 'px'; el.style.width = width + 'px';
      const full = dynName(d), short = dynShort(d);
      el.title = full + '：' + fmtShort(d.from) + '—' + fmtShort(d.to);
      el.classList.remove('vertical');
      if (width >= textW(full, 13) + 8) el.textContent = full;
      else if (width >= textW(short, 12) + 6) el.textContent = short;
      else { el.textContent = ''; callouts.push({ go: () => { stopPlay(); setYear(d.from); }, center: left + width / 2, text: short, title: el.title, color: d.color }); }
    });
    placeCallouts(inner, callouts);
    // 大事件标签分层排列
    const mob = window.MOB && MOB.is();  // 手机：时间轴矮一些，大事件排两行
    const levels = mob ? [8, 32] : [14, 40, 66], lastRight = levels.map(() => -Infinity);
    const minorRow = mob ? 56 : 94; let minorRight = -Infinity;
    const order = EVENTS.map((_, i) => i).sort((a, b) => ((EVENTS[a].t || 1) - (EVENTS[b].t || 1)) || EVENTS[a].year - EVENTS[b].year);
    for (const i of order) {
      const ev = EVENTS[i];
      const { tick, stem, label, span } = evEls[i];
      label.textContent = eE(ev) && eE(ev).tl ? eE(ev).tl : evName(ev);
      tick.title = evName(ev) + ' (' + fmtShort(ev.year) + ')';
      const x = xOf(ev.year);
      tick.style.left = x + 'px';
      tick.classList.toggle('minor', ev.t === 2); label.classList.toggle('minor', ev.t === 2);
      if (span) { span.style.left = xOf(evStart(ev)) + 'px'; span.style.width = (xOf(evEnd(ev)) - xOf(evStart(ev))) + 'px'; }
      const w = label.offsetWidth || textW(label.textContent, ev.t === 2 ? 11.5 : 12.5) + 16;
      let top;
      if (ev.t === 2) {
        // 第二层：只放在最下面一行，放不下就只留圆点
        const ok = minorRight + 6 < x - w / 2;
        label.hidden = stem.hidden = !ok;
        if (!ok) continue;
        minorRight = x + w / 2; top = minorRow;
      } else {
        let lv = levels.findIndex((_, k) => lastRight[k] + 6 < x - w / 2);
        if (lv < 0) lv = lastRight.indexOf(Math.min(...lastRight));
        lastRight[lv] = x + w / 2; top = levels[lv];
      }
      label.style.left = x + 'px'; label.style.top = top + 'px';
      stem.style.left = x + 'px'; stem.style.top = '0px'; stem.style.height = top + 'px';
    }
    // 年份刻度
    const ruler = $('tl-ruler'); ruler.textContent = '';
    const cz = document.createElement('div'); cz.className = 'compress';
    cz.style.left = '0px'; cz.style.width = xOf(-770) + 'px'; cz.title = '这段时间轴已压缩显示';
    ruler.appendChild(cz);
    const pxPerYear = W / TOTAL;
    const steps = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
    const major = steps.find((s) => s * pxPerYear >= 56) || 1000;
    const minor = steps.slice().reverse().find((s) => s < major && major % s === 0 && s * pxPerYear >= 7) || major;
    let lastLabel = -Infinity, lastMinor = -Infinity;
    for (let y = Math.ceil(MIN_YEAR / minor) * minor; y <= MAX_YEAR; y += minor) {
      const x = xOf(y);
      const isMajor = y % major === 0;
      if (!isMajor && x - lastMinor < 6) continue;
      lastMinor = x;
      const t = document.createElement('div');
      t.className = 'rt ' + (isMajor ? 'major' : 'minor'); t.style.left = x + 'px';
      ruler.appendChild(t);
      if (isMajor && x - lastLabel >= 48) {
        lastLabel = x;
        const l = document.createElement('div'); l.className = 'rl'; l.style.left = x + 'px';
        l.textContent = y === 0 ? ui('ce') : isEn() && y < 0 ? -y + ' BC' : fmtShort(y);
        ruler.appendChild(l);
      }
    }
    updateCursor();
    scroller.scrollLeft = xOf(keepYear) - scroller.clientWidth / 2;
  }
  function updateCursor() { $('tl-cursor').style.left = xOf(state.year) + 'px'; }
  function keepCursorVisible() {
    const x = xOf(state.year), sl = scroller.scrollLeft, cw = scroller.clientWidth;
    if (x < sl + 40 || x > sl + cw - 40) scroller.scrollLeft = x - cw / 2;
  }
  const evIndexOf = (target) => {
    const el = target.closest('[data-ev]');
    return el ? +el.dataset.ev : -1;
  };

  // 在任意一根轴上点击或拖动，都能选年份；点在大事件上则选中该事件
  let tlDrag = null;
  const yearAtClient = (clientX) => Math.round(yearOf(clientX - inner.getBoundingClientRect().left));
  inner.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    stopPlay();
    const ev = evIndexOf(e.target);
    tlDrag = { id: e.pointerId, startX: e.clientX, ev, moved: false };
    if (ev < 0) setYear(yearAtClient(e.clientX));
    try { inner.setPointerCapture(e.pointerId); } catch (_) { /* 某些环境不支持 */ }
  });
  inner.addEventListener('pointermove', (e) => {
    const x = e.clientX - inner.getBoundingClientRect().left;
    const hv = $('tl-hover');
    hv.style.display = 'block'; hv.style.left = x + 'px';
    hv.firstChild.textContent = isEn() ? fmtYear(Math.round(yearOf(x)) || 1) : fmtShort(Math.round(yearOf(x))) + ' 年';
    if (!tlDrag) return;
    if (Math.abs(e.clientX - tlDrag.startX) > 3) tlDrag.moved = true;
    if (tlDrag.moved || tlDrag.ev < 0) setYear(yearAtClient(e.clientX));
  });
  inner.addEventListener('pointerleave', () => { $('tl-hover').style.display = 'none'; });
  const endTl = () => {
    if (tlDrag && tlDrag.ev >= 0 && !tlDrag.moved) selectEvent(tlDrag.ev);
    tlDrag = null;
  };
  inner.addEventListener('pointerup', endTl);
  inner.addEventListener('pointercancel', () => { tlDrag = null; });
  // 点朝代色块：双击跳到该朝代开头
  $('tl-dynasties').addEventListener('dblclick', (e) => {
    const i = dynSegs.indexOf(e.target.closest('.dyn-seg'));
    if (i >= 0) { setYear(DYN[i].from); keepCursorVisible(); }
  });
  $('tl-zoom-in').addEventListener('click', () => { tlZoom = Math.min(16, tlZoom * 2); layoutTimeline(); keepCursorVisible(); });
  $('tl-zoom-out').addEventListener('click', () => { tlZoom = Math.max(1, tlZoom / 2); layoutTimeline(); keepCursorVisible(); });

  /* ================= 状态 ================= */
  const state = { year: MIN_YEAR, dynIndex: -1, selected: -1, snapKey: undefined, phaseStart: null };

  function dynastyAt(y) {
    for (let i = DYN.length - 1; i >= 0; i--) if (DYN[i].from <= y && y <= DYN[i].to) return i;
    return -1;
  }

  function setYear(y, keepSelection) {
    y = Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(y)));
    if (y === 0) y = state.year < 0 ? 1 : -1; // 历史上没有“公元0年”
    state.year = y;
    $('year-text').textContent = fmtYear(y);
    $('year-input').placeholder = String(y);
    updateCursor();

    const di = dynastyAt(y);
    const d = DYN[di];
    if (di !== state.dynIndex) {
      state.dynIndex = di;
      dynSegs.forEach((el, i) => el.classList.toggle('current', i === di));
      $('dynasty-badge').textContent = d ? (isEn() ? dynShort(d) : d.name) : ui('gap');
      $('dynasty-badge').style.background = d ? d.color : '#7f8b8d';
      $('dyn-name').textContent = d ? dynName(d) : ui('gapLong');
      $('dyn-range').textContent = d ? fmtYear(d.from) + ' — ' + fmtYear(d.to) : '';
      $('dyn-capital').textContent = d ? ui('capital') + dynCaps(d).join(isEn() ? '; ' : '、') : '';
      $('dyn-summary').textContent = d ? dynSummary(d) : '';
      drawPeopleChips($('cn-people'), $('cn-people-box'), d && (window.CN_PEOPLE || {})[d.name]);
      drawCapitals(d);
      currentSnap = undefined; // 换朝代时按新朝代配色重画
    }

    const info = periodAt(y);
    const key = info ? info.phase.snap : null;
    if (key !== state.snapKey || currentSnap === undefined) {
      state.snapKey = key;
      drawBorders(info, d);
      $('phase-box').hidden = !info;
      $('phase-text').textContent = !info ? '' : isEn()
        ? JEN.overviews[key + '@' + info.phase.until] || JEN.captions[key] || ''
        : info.phase.overview || (SNAPS[key] && SNAPS[key].caption) || '';
      const note = !info && y < -403 ? ui('noBorders') : '';
      $('map-note').textContent = note;
    }
    drawNeighborNames(y, info);
    drawCities(y, d);
    const pStart = info ? info.start + ':' + info.end : null;
    if (pStart !== state.phaseStart) { state.phaseStart = pStart; drawMilestones(info); }

    // 事件在地图上的显示规则：发生之后才出现，并一直显示到它所在朝代结束；朝代过去了就隐藏
    EVENTS.forEach((ev, i) => {
      const visible = y >= evStart(ev) && (y <= evEnd(ev) || dynastyAt(y) === dynastyAt(evEnd(ev)));
      const active = y >= evStart(ev) - 3 && y <= evEnd(ev) + 12;
      markers[i].g.style.display = visible ? '' : 'none';
      markers[i].visible = visible;
      markers[i].g.classList.toggle('active', visible && active);
      evEls[i].tick.classList.toggle('reached', y >= ev.year);
    });

    if (!keepSelection) {
      if (state.selected >= 0) {
        const ev = EVENTS[state.selected];
        if (y < evStart(ev) - 3 || y > evEnd(ev) + 12) { state.selected = -1; $('event-card').hidden = true; }
      }
      if (msSelected && Math.abs(msSelected.year - y) > 3) { msSelected = null; if (state.selected < 0) $('event-card').hidden = true; }
    }
    markMilestones();
    highlightEventUI();
    sizeAll();
  }

  function highlightEventUI() {
    const i = state.selected;
    evEls.forEach((el, k) => { el.label.classList.toggle('selected', k === i); el.tick.classList.toggle('selected', k === i); });
    markers.forEach((m, k) => m.g.classList.toggle('selected', k === i));
  }
  function showCard({ kicker, name, meta, desc, nav, wiki }) {
    $('event-card').hidden = false;
    setWiki($('ev-wiki'), wiki && wiki[0], wiki && wiki[1]);
    $('ev-kicker').textContent = kicker;
    $('ev-name').textContent = name;
    $('ev-meta').textContent = meta;
    $('ev-desc').textContent = desc;
    $('ev-desc').hidden = !desc;
    $('ev-prev').parentElement.hidden = !nav;
  }

  function selectEvent(i) {
    stopPlay();
    msSelected = null;
    state.selected = i;
    const ev = EVENTS[i];
    setYear(ev.year, true);
    const when = evStart(ev) !== evEnd(ev) ? fmtShort(evStart(ev)) + '—' + fmtShort(evEnd(ev)) + (isEn() ? '' : ' 年') : fmtYear(ev.year);
    showCard({ kicker: ui(ev.t === 2 ? 'minorEv' : 'major')(i + 1, EVENTS.length), name: evName(ev), meta: when + ' · ' + evPlace(ev), desc: evDesc(ev), nav: true, wiki: [ev.name, evEnName(ev)] });
    $('ev-prev').disabled = i === 0;
    $('ev-next').disabled = i === EVENTS.length - 1;
    highlightEventUI();
    sizeAll();
    keepCursorVisible();
    ensureVisible(ev.coord);
    $('panel').scrollTop = 0;
  }
  $('ev-prev').addEventListener('click', () => state.selected > 0 && selectEvent(state.selected - 1));
  $('ev-next').addEventListener('click', () => state.selected < EVENTS.length - 1 && selectEvent(state.selected + 1));

  /* ================= 自动播放 ================= */
  let playing = false, last = 0, acc = 0;
  function frame(t) {
    if (!playing) return;
    const dt = last ? (t - last) / 1000 : 0; last = t;
    acc += dt * +$('speed').value;
    if (acc >= 1) {
      const step = Math.floor(acc); acc -= step;
      let ny = state.year + step;
      if (state.year < 0 && ny >= 0) ny += 1;
      setYear(ny);
      keepCursorVisible();
      if (state.year >= MAX_YEAR) { stopPlay(); return; }
    }
    requestAnimationFrame(frame);
  }
  function startPlay() {
    if (state.year >= MAX_YEAR) setYear(MIN_YEAR);
    playing = true; last = 0; acc = 0; $('play').textContent = '❚❚';
    requestAnimationFrame(frame);
  }
  function stopPlay() { playing = false; $('play').textContent = '▶'; }
  $('play').addEventListener('click', () => (playing ? stopPlay() : startPlay()));

  $('year-input').addEventListener('change', (e) => {
    const v = parseInt(e.target.value, 10);
    if (!isNaN(v)) { stopPlay(); setYear(v); keepCursorVisible(); }
    e.target.value = '';
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (document.body.dataset.view !== 'cn') return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); stopPlay();
      const step = (e.shiftKey ? 10 : 1) * (e.key === 'ArrowRight' ? 1 : -1);
      let ny = state.year + step;
      if ((state.year < 0) !== (ny < 0) || ny === 0) ny += step > 0 ? 1 : -1;
      setYear(ny); keepCursorVisible();
    } else if (e.key === ' ' && e.target.tagName !== 'BUTTON') {
      e.preventDefault(); playing ? stopPlay() : startPlay();
    }
  });

  window.addEventListener('resize', () => { applyView(); layoutTimeline(); });

  $('about-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const open = $('about').hidden;
    $('about').hidden = !open; $('about-btn').setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('#about')) { $('about').hidden = true; $('about-btn').setAttribute('aria-expanded', false); } });

  /* ================= 切换语言 ================= */
  const provLabels = [...document.querySelectorAll('.prov-label')];
  const provNames = window.CHINA_PROVINCES.filter((p) => !['香港', '澳门'].includes(p.n)).map((p) => p.n);
  function applyLangStatic() {
    document.documentElement.lang = isEn() ? 'en' : 'zh-CN';
    document.body.classList.toggle('en', isEn());
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = ui(el.dataset.i18n); });
    document.title = isEn() ? 'The Big History · World History Atlas' : '历·史 — 世界历史地图';
    $('year-input').setAttribute('placeholder', ui('inputPh'));
    $('lang-btn').textContent = isEn() ? '中文' : 'EN';
    $('lang-btn').title = isEn() ? '切换到中文' : 'Switch to English';
    provLabels.forEach((t, i) => { t.textContent = tr(provNames[i]); });
    provTitles.forEach((t) => { t.textContent = (isEn() ? 'Modern ' : '今') + tr(t.dataset.prov); });
    markers.forEach((m, i) => {
      m.t.textContent = evName(EVENTS[i]);
      m.tip.textContent = evName(EVENTS[i]) + ' (' + fmtShort(EVENTS[i].year) + ')';
    });
  }
  function setLang(lang) {
    LANG = lang;
    try { localStorage.setItem('hx-lang', lang); } catch (_) { /* 无本地存储 */ }
    applyLangStatic();
    const sel = state.selected, ms = msSelected;
    currentSnap = undefined; state.dynIndex = -2; state.phaseStart = undefined; nbKey = null;
    layoutTimeline();
    setYear(state.year, true);
    if (sel >= 0) selectEvent(sel);
    else if (ms) { const again = MILESTONES.find((x) => x === ms); if (again) selectMilestone(again); }
  }
  $('lang-btn').addEventListener('click', () => { setLang(isEn() ? 'zh' : 'en'); if (window.VIEWS) window.VIEWS.refresh(); });
  window.HX = { isEn, ui, fmtYear, fmtShort, textW, relayoutChina: () => { applyView(); layoutTimeline(); keepCursorVisible(); }, stopPlay: () => stopPlay(),
    showChinaYear: () => { $('dynasty-badge').hidden = false; state.dynIndex = -2; setYear(state.year, true); },
    // 大事年表用：中国部分的条目（朝代建立、重大事件、阶段事件）
    chinaChron: () => [].concat(
      DYN.map((d) => ({ y: d.from, text: (isEn() ? 'Founding: ' : '') + dynName(d) + (isEn() ? '' : '建立'), lvl: 1, kind: 'dyn' })),
      EVENTS.map((e, i) => ({ y: e.year, text: evName(e), lvl: e.t === 2 ? 1.5 : 1, kind: 'ev', i, zh: e.name, en: evEnName(e) })),
      MILESTONES.map((m) => ({ y: m.year, text: msHead(m), lvl: 2, kind: 'ms', m })),
      (window.CN_ANNALS || []).map(([y, zh, en]) => ({ y, text: isEn() ? en : zh, lvl: 2, kind: 'yr' }))),
    wikiUrl, drawPeopleChips, placeCallouts, proj,
    // 文人墨客页用：某一年的历代疆域（已投影的路径、配色、名称）和当时的朝代
    bordersAt: (y) => {
      const info = periodAt(y), d = DYN[dynastyAt(y)];
      const snap = info && SNAPS[info.phase.snap];
      const order = { neighbor: 0, protectorate: 1, rival: 2, main: 3 };
      const pols = !snap ? [] : snap.polities.slice().sort((a, b) => (order[a.role] || 0) - (order[b.role] || 0)).map((f) => {
        const role = f.role || 'neighbor';
        return { d: shapePath(f.shape), role, fill: role === 'main' || role === 'protectorate' ? (d ? d.color : '#d9472b') : colorOf(f.title),
          name: f.title ? tr(f.title) : '', zh: f.title || '', at: f.anchor ? proj(f.anchor) : null };
      });
      return { key: info ? info.phase.snap : null, pols, dyn: d ? { name: isEn() ? dynShort(d) : d.name, color: d.color } : null };
    },
    gotoChina: (it) => {
      if (it && it.kind === 'ev') { selectEvent(it.i); return; }
      setYear(it.y); keepCursorVisible();
      if (it && it.kind === 'ms') selectMilestone(it.m);
    } };

  /* ================= 启动 ================= */
  applyLangStatic();
  applyView();
  layoutTimeline();
  // 网址后加 #1644 这样的年份，可直接打开到那一年
  const fromHash = parseInt(decodeURIComponent(location.hash.slice(1)), 10);
  if (!isNaN(fromHash)) {
    const hit = EVENTS.findIndex((e) => e.year === fromHash);
    if (hit >= 0) selectEvent(hit); else { setYear(fromHash); keepCursorVisible(); }
  } else selectEvent(0);
})();
