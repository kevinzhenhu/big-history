/* 大航海：世界地图上的著名航线。点航线、停靠点、列表或下方时间轴，右侧显示航海家、照片、关键词与航程。 */
(function () {
  'use strict';
  const HX = window.HX, V = window.VOYAGES || [];
  const $ = (id) => document.getElementById(id);
  const NS = 'http://www.w3.org/2000/svg';
  const en = () => HX.isEn();
  const T = {
    intro_k: ['大航海', 'Age of Discovery'],
    intro_h: ['大航海', 'Voyages of Discovery'],
    intro_p: ['从郑和下西洋到达尔文随小猎犬号环球，十五次改变世界地图的远航。点地图上的航线、下方时间轴或这张列表，看航海家本人、航线、到达各地的日期和沿途大事。',
      'From Zheng He to Darwin on the Beagle: fifteen voyages that redrew the map of the world. Click a route on the map, a bar on the timeline or this list to see the explorer, the route, when each place was reached and what happened there.'],
    kicker: ['航海家', 'Explorer'],
    sponsor: ['资助', 'Sponsor'], ship: ['船队', 'Ships'], years: ['航程', 'Voyage'],
    stops: ['航程与停靠（点任一站可在地图上定位）', 'Route and landfalls (click one to find it on the map)'],
    prev: ['‹ 上一次航行', '‹ Previous voyage'], next: ['下一次航行 ›', 'Next voyage ›'],
    all: ['全部航线', 'All routes'],
    hint: ['点时间轴上的年份只看那个年代的航线，点色条看单次航行，或按 ▶ 播放', 'Click a year to see that era\'s voyages, a bar for one voyage, or ▶ to play'],
    stopN: (i) => [`第 ${i} 站`, `Stop ${i}`],
    upto: (y) => [`${y} 年前后的航线 · 地名用当时的称呼`, `Voyages around ${y} · place names as of then`],
    allYr: ['1400 — 1850 年', '1400 – 1850'],
  };
  const t = (k) => T[k][en() ? 1 : 0];

  // ---------- 投影：米勒圆柱投影（左右可无缝衔接，太平洋航线不会断开） ----------
  const S = 100, D2R = Math.PI / 180, W360 = 2 * Math.PI * S;
  const P = ([lon, lat]) => {
    const f = Math.max(-84, Math.min(84, lat)) * D2R;
    return [lon * D2R * S, -1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * f)) * S];
  };
  const svg = $('map-sea');
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  // 平滑曲线（Catmull-Rom 转三次贝塞尔），航线穿过每个停靠点但没有尖角
  const curveOf = (pts) => {
    if (pts.length < 3) return pathOf(pts);
    const f = (n) => n.toFixed(1);
    let d = 'M' + f(pts[0][0]) + ',' + f(pts[0][1]);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += 'C' + f(c1[0]) + ',' + f(c1[1]) + ' ' + f(c2[0]) + ',' + f(c2[1]) + ' ' + f(p2[0]) + ',' + f(p2[1]);
    }
    return d;
  };
  const pathOf = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('');

  // 把经度展开成连续的（跨越 180° 经线时不跳回去）
  for (const v of V) {
    let prev = null;
    v.u = v.stops.map((s) => {
      let lon = s.c[0];
      if (prev !== null) { while (lon - prev > 180) lon -= 360; while (lon - prev < -180) lon += 360; }
      prev = lon; return [lon, s.c[1]];
    });
    v.from = v.from || +String(v.stops.find((s) => s.d).d).slice(0, 4);
    v.img = 'img/voy/' + (v.id.startsWith('cook') ? 'cook' : v.id) + '.jpg';
  }

  // ---------- 视图（缩放 / 拖动） ----------
  let vb = null;
  const HOME = (() => { const a = P([-170, 76]), b = P([190, -56]); return [a[0], a[1], b[0] - a[0], b[1] - a[1]]; })();
  // 手机竖屏：世界地图按高度铺满，横向以大西洋—印度洋为中心（左右可拖动）
  const HOME_MX = 0.48;
  const home = () => fit(HOME, window.MOB && MOB.is());
  function fit(box, cover, cov = 0) {
    const r = svg.getBoundingClientRect(); if (!r.width) return box;
    const ar = r.width / (r.height * (1 - cov)); let [x, y, w, h] = box;
    if (cover && w / h > ar) { const nw = h * ar; x += (w - nw) / 2 + (HOME_MX - 0.5) * (w - nw); w = nw; return [x, y, w, h]; }
    if (w / h > ar) { const nh = w / ar; y -= (nh - h) / 2; h = nh; } else { const nw = h * ar; x -= (nw - w) / 2; w = nw; }
    return [x, y, w, h / (1 - cov)];
  }
  let plT = null;
  function setVB(b) { vb = b; svg.setAttribute('viewBox', b.join(' ')); scaleText(); clearTimeout(plT); plT = setTimeout(() => drawStops(), 120); }
  function K() { const r = svg.getBoundingClientRect(); return r.width ? vb[2] / r.width : 1; }
  function scaleText() {
    const k = K();
    svg.querySelectorAll('[data-fs]').forEach((n) => n.setAttribute('font-size', n.dataset.fs * k));
    svg.querySelectorAll('[data-r]').forEach((n) => n.setAttribute('r', n.dataset.r * k));
    svg.querySelectorAll('.sea-lbl').forEach((n) => n.setAttribute('stroke-width', 3 * k));
    svg.querySelectorAll('[data-dx]').forEach((n) => { n.setAttribute('x', +n.dataset.x + n.dataset.dx * k); n.setAttribute('y', +n.dataset.y + n.dataset.dy * k); });
  }
  function zoomAt(f, cx, cy) {
    let [x, y, w, h] = vb; const nw = Math.max(80, Math.min(HOME[2] * 1.6, w * f)), nh = h * nw / w;
    if (cx === undefined) { cx = x + w / 2; cy = y + h / 2; }
    setVB([cx - (cx - x) * nw / w, cy - (cy - y) * nh / h, nw, nh]);
  }
  svg.addEventListener('wheel', (e) => {
    e.preventDefault(); const r = svg.getBoundingClientRect();
    zoomAt(e.deltaY > 0 ? 1.2 : 1 / 1.2, vb[0] + (e.clientX - r.left) / r.width * vb[2], vb[1] + (e.clientY - r.top) / r.height * vb[3]);
  }, { passive: false });
  let drag = null;
  svg.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, vb: vb.slice(), moved: false }; });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return; drag.moved = true;
    const k = K(); setVB([drag.vb[0] - dx * k, drag.vb[1] - dy * k, drag.vb[2], drag.vb[3]]);
  });
  window.addEventListener('pointerup', () => { if (drag && drag.moved) svg.dataset.dragged = '1'; drag = null; setTimeout(() => delete svg.dataset.dragged, 0); });
  if (window.MOB) MOB.pinch(svg, { zoomAt, cancel: () => { drag = null; svg.dataset.dragged = '1'; setTimeout(() => delete svg.dataset.dragged, 400); },
    shift: (dx, dy) => setVB([vb[0] + dx, vb[1] + dy, vb[2], vb[3]]) });
  $('sea-zoom-in').onclick = () => zoomAt(1 / 1.4);
  $('sea-zoom-out').onclick = () => zoomAt(1.4);
  $('sea-zoom-reset').onclick = () => setVB(home());

  // ---------- 底图：陆地画三份（-360°、0°、+360°），左右拖动无缝 ----------
  function drawBase() {
    const g = $('sea-base'), grid = $('sea-grid');
    const unwrap = (ring) => { let pv = null; return ring.map(([lon, lat]) => { if (pv !== null) { while (lon - pv > 180) lon -= 360; while (lon - pv < -180) lon += 360; } pv = lon; return [lon, lat]; }); };
    const LAND = window.WORLD_LAND || [];  // 世界底图在第一次打开本页时才加载
    const d = LAND.map((ring) => pathOf(unwrap(ring).map(P)) + 'Z').join('');
    for (const off of [-1, 0, 1]) el('path', { d, class: 'sea-land', transform: `translate(${off * W360},0)` }, g);
    for (let lat = -60; lat <= 60; lat += 20) { const y = P([0, lat])[1]; el('line', { x1: -W360 * 1.5, x2: W360 * 1.5, y1: y, y2: y, class: lat ? 'sea-gl' : 'sea-gl eq' }, grid); }
    for (let lon = -540; lon <= 540; lon += 30) { const x = P([lon, 0])[0]; el('line', { x1: x, x2: x, y1: P([0, 84])[1], y2: P([0, -84])[1], class: 'sea-gl' }, grid); }
  }

  // ---------- 航线 ----------
  let sel = -1, cursorYear = null, stopSel = -1;
  const routeEls = [];
  function drawRoutes() {
    const g = $('sea-routes'); g.textContent = '';
    V.forEach((v, i) => {
      const grp = el('g', { class: 'sea-route', 'data-i': i }, g);
      const d = curveOf(v.u.map(P));
      for (const off of [-1, 0, 1]) {
        const tr = `translate(${off * W360},0)`;
        el('path', { d, class: 'hit', transform: tr }, grp);
        el('path', { d, class: 'line', stroke: v.color, transform: tr }, grp);
      }
      const ti = el('title', {}, grp); ti.textContent = '';
      grp.addEventListener('click', () => { if (!svg.dataset.dragged) select(i, true); });
      routeEls[i] = grp;
    });
  }
  function nm(v) { return en() ? v.en : v.zh; }
  // 时间轴上用简称：哥伦布、麦哲伦、库克（一）……
  function shortWho(v) {
    const full = who(v), last = en() ? full.split(' ').slice(-1)[0] : full.split('·').slice(-1)[0];
    const extra = { cook1: ['（第一次）', ' (1st)'], cook3: ['（第三次）', ' (3rd)'], zhenghe: ['（第七次）', ' (7th)'] }[v.id];
    const base = v.id === 'gama' ? (en() ? 'da Gama' : '达·伽马') : v.id === 'zhenghe' ? (en() ? 'Zheng He' : '郑和') : last;
    return base + (extra ? extra[en() ? 1 : 0] : '');
  }
  function who(v) { return en() ? v.who_en : v.who_zh; }

  function fmtD(d) {
    if (!d) return '';
    const [y, m, dd] = String(d).split('-').map(Number);
    const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    if (en()) return (dd ? dd + ' ' : '') + (m ? M[m - 1] + ' ' : '') + y;
    return y + ' 年' + (m ? ' ' + m + ' 月' : '') + (dd ? ' ' + dd + ' 日' : '');
  }
  const yOf = (s) => s.d ? +String(s.d).slice(0, 4) : null;

  // 选中航线的停靠点（画在最靠近当前视野中心的那一份上）
  function drawStops() {
    const g = $('sea-stops'); g.textContent = '';
    $('sea-tags').textContent = '';
    if (sel < 0) { drawLabels(drawTags()); return; }
    const v = V[sel];
    const cx = vb ? vb[0] + vb[2] / 2 : 0;
    const mid = P(v.u[Math.floor(v.u.length / 2)])[0];
    const off = Math.round((cx - mid) / W360) * W360;
    let n = 0;
    v.stops.forEach((s, j) => {
      if (!s.d) return; n++;
      if (cursorYear !== null && yOf(s) > cursorYear) return;
      const [x0, y] = P(v.u[j]), x = x0 + off;
      const a = el('g', { class: 'sea-stop-g' + (j === stopSel ? ' on' : ''), 'data-j': j }, g);
      el('circle', { cx: x, cy: y, 'data-r': j === stopSel ? 8 : 6, r: 6, fill: '#fff', stroke: v.color, class: 'sea-dot' }, a);
      const num = el('text', { x, y, 'data-x': x, 'data-y': y, 'data-dx': 0, 'data-dy': 3.5, 'data-fs': 9, class: 'sea-num', 'text-anchor': 'middle' }, a); num.textContent = n;
      const lb = el('text', { x, y, 'data-x': x, 'data-y': y, 'data-dx': 9, 'data-dy': 4, 'data-fs': 12, class: 'sea-lbl' }, a);
      lb.textContent = (en() ? s.en : s.zh) + ' · ' + (en() ? fmtD(s.d) : fmtD(s.d).replace(/ /g, ''));
      const ti = el('title', {}, a); ti.textContent = (en() ? s.ne : s.nz) || '';
      a.addEventListener('click', (e) => { e.stopPropagation(); if (!svg.dataset.dragged) pickStop(j, false); });
    });
    scaleText(); placeLabels();
  }
  // ---------- 底图注记：大洲、国家、海洋、港口（按缩放级别显示，互相挡住的自动隐藏） ----------
  const LB = window.SEA_LABELS || {}, HIST = window.SEA_HIST || {};
  // 地名按哪一年显示：选了年份用年份；选了某次航行用它出发那年；都没有就用现代名
  const eraYear = () => cursorYear !== null ? cursorYear : sel >= 0 ? V[sel].from : null;
  const LSTYLE = { continent: 15, ocean: 15, sea: 12, country: 13, port: 11.5 };
  // 没选中航行时，在每条航线上挂一个小名签（航海家 + 年份），点名签即选中；互相不重叠
  function drawTags() {
    const g = $('sea-tags'); g.textContent = '';
    if (!vb) return [];
    const k = K(), cx = vb[0] + vb[2] / 2, svgR = svg.getBoundingClientRect(), placed = [];
    for (const sel2 of ['#sea-wrap .map-tools', '#sea-legend']) { const o = document.querySelector(sel2); if (o) placed.push(o.getBoundingClientRect()); }
    const hit = (r) => placed.some((q) => r.left < q.right + 3 && r.right > q.left - 3 && r.top < q.bottom + 2 && r.bottom > q.top - 2);
    const inView = (r) => r.left > svgR.left + 4 && r.right < svgR.right - 4 && r.top > svgR.top + 4 && r.bottom < svgR.bottom - 4;
    const order = V.map((v, i) => i).filter((i) => inEra(V[i])).sort((a, b) => V[a].from - V[b].from);
    for (const i of order) {
      const v = V[i], pts = v.u.map(P);
      // 沿航线累计长度，按几个比例找候选位置
      const cum = [0]; for (let j = 1; j < pts.length; j++) cum.push(cum[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
      const L = cum[cum.length - 1];
      const at = (f) => { const d = f * L; let j = 1; while (j < cum.length - 1 && cum[j] < d) j++; const t2 = (d - cum[j - 1]) / ((cum[j] - cum[j - 1]) || 1); return [pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * t2, pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * t2]; };
      const a = el('g', { class: 'sea-tag', 'data-i': i }, g);
      const rect = el('rect', { rx: 9 * k, ry: 9 * k, fill: '#fffdf7', stroke: v.color }, a);
      const tx = el('text', { 'font-size': 12.5 * k, fill: v.color, 'text-anchor': 'middle' }, a);
      tx.textContent = shortWho(v) + ' ' + v.from;
      let ok = false;
      for (const f of [0.5, 0.38, 0.62, 0.28, 0.72, 0.18, 0.82, 0.45, 0.55]) {
        let [x, y] = at(f); x += Math.round((cx - x) / W360) * W360;
        tx.setAttribute('x', x); tx.setAttribute('y', y + 4 * k);
        const bb = tx.getBBox();
        rect.setAttribute('x', bb.x - 7 * k); rect.setAttribute('y', bb.y - 2.5 * k); rect.setAttribute('width', bb.width + 14 * k); rect.setAttribute('height', bb.height + 5 * k);
        const r = a.getBoundingClientRect();
        if (inView(r) && !hit(r)) { placed.push(r); ok = true; break; }
      }
      if (!ok) { a.remove(); continue; }
      const ti = el('title', {}, a); ti.textContent = nm(v);
      a.addEventListener('click', (e) => { e.stopPropagation(); if (!svg.dataset.dragged) select(i, true); });
      a.addEventListener('pointerenter', () => routeEls[i].classList.add('hl'));
      a.addEventListener('pointerleave', () => routeEls[i].classList.remove('hl'));
    }
    return placed;
  }
  function drawLabels(obstacles) {
    const g = $('sea-labels'); g.textContent = '';
    if (!vb) return;
    const z = HOME[2] / vb[2], k = K(), cx = vb[0] + vb[2] / 2, svgR = svg.getBoundingClientRect();
    const placed = obstacles ? obstacles.slice() : [];
    for (const sel2 of ['#sea-wrap .map-tools', '#sea-legend']) { const o = document.querySelector(sel2); if (o) placed.push(o.getBoundingClientRect()); }
    const hit = (r) => placed.some((q) => r.left < q.right + 2 && r.right > q.left - 2 && r.top < q.bottom + 1 && r.bottom > q.top - 1);
    for (const kind of ['ocean', 'continent', 'country', 'sea', 'port']) {
      for (const L of LB[kind] || []) {
        const [lon, lat, zh0, en0, minZ, maxZ] = L;
        let zh = zh0, enN = en0;
        const yr = eraYear(), hs = yr !== null && HIST[zh0];
        if (hs) { const h = hs.find((x) => yr < x[0]); if (h) { if (h[1] === null) continue; zh = h[1]; enN = h[2]; } }
        if (z < minZ || (maxZ && z > maxZ)) continue;
        let [x, y] = P([lon, lat]); x += Math.round((cx - x) / W360) * W360;
        if (x < vb[0] - 50 * k || x > vb[0] + vb[2] + 50 * k || y < vb[1] || y > vb[1] + vb[3]) continue;
        const a = el('g', { class: 'sl sl-' + kind }, g);
        let tx = x, ty = y, anchor = 'middle';
        if (kind === 'port') { el('circle', { cx: x, cy: y, r: 2.6 * k, class: 'sl-dot' }, a); tx = x + 5 * k; ty = y + 4 * k; anchor = 'start'; }
        else ty = y + LSTYLE[kind] * 0.35 * k;
        const tEl = el('text', { x: tx, y: ty, 'text-anchor': anchor, 'font-size': LSTYLE[kind] * k, 'stroke-width': 3 * k }, a);
        tEl.textContent = en() ? enN : zh;
        if (enN) { tEl.dataset.nk = enN; tEl.dataset.nt = 'sea'; }
        const r = a.getBoundingClientRect();
        if (hit(r)) { a.remove(); continue; }
        placed.push(r);
      }
    }
  }
  // 停靠点名字互相挡住时，换到左边/上下，实在放不下就只留编号（鼠标移上去仍可看到）
  function placeLabels() {
    const svgR = svg.getBoundingClientRect(), placed = [];
    const hit = (r) => placed.some((q) => r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top);
    const dots = [...$('sea-stops').querySelectorAll('.sea-dot')].map((c) => c.getBoundingClientRect());
    placed.push(...dots);
    const k = K();
    const gs = [...$('sea-stops').querySelectorAll('.sea-stop-g')];
    gs.sort((a, b) => (b.classList.contains('on') ? 1 : 0) - (a.classList.contains('on') ? 1 : 0));
    for (const g of gs) {
      const lb = g.querySelector('.sea-lbl'); lb.style.display = '';
      const tries = [[9, 4, 'start'], [-9, 4, 'end'], [9, 17, 'start'], [9, -9, 'start'], [-9, 17, 'end'], [-9, -9, 'end']];
      let ok = false;
      for (const [dx, dy, an] of tries) {
        lb.dataset.dx = dx; lb.dataset.dy = dy; lb.setAttribute('text-anchor', an);
        lb.setAttribute('x', +lb.dataset.x + dx * k); lb.setAttribute('y', +lb.dataset.y + dy * k);
        const r = lb.getBoundingClientRect();
        const inside = r.right > svgR.left && r.left < svgR.right && r.bottom > svgR.top && r.top < svgR.bottom;
        if (!inside || !hit(r)) { if (inside) placed.push(r); ok = true; break; }
      }
      if (!ok) lb.style.display = 'none';
    }
    drawLabels(placed);
  }

  // 选了年份时只显示"那个年代"的航线：已出发、且结束不超过 30 年
  const ERA = 30;
  const inEra = (v) => cursorYear === null || (v.from <= cursorYear && v.to >= cursorYear - ERA);
  function styleRoutes() {
    V.forEach((v, i) => {
      const g = routeEls[i]; if (!g) return;
      const vis = inEra(v);
      g.classList.toggle('off', !vis);
      g.classList.toggle('on', i === sel);
      g.classList.toggle('dim', sel >= 0 && i !== sel);
      g.querySelector('title').textContent = nm(v) + ' · ' + v.from + (v.to !== v.from ? '—' + v.to : '');
    });
    if (sel >= 0) $('sea-routes').appendChild(routeEls[sel]);
  }

  function zoomTo(pts) {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of pts) { const [x, y] = P(p); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const pw = Math.max(x1 - x0, 120), ph = Math.max(y1 - y0, 80), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    setVB(fit([cx - pw * 0.6, cy - ph * 0.62, pw * 1.2, ph * 1.24], false, window.MOB ? MOB.covered(svg) : 0));
  }

  // ---------- 右侧面板 ----------
  function select(i, zoom) {
    if (i >= 0 && zoom && cursorYear !== null && !inEra(V[i])) { cursorYear = V[i].from; sel = i; renderIntro(); }
    sel = i; stopSel = -1;
    $('sea-card').hidden = i < 0; $('sea-intro').hidden = i >= 0;
    styleRoutes(); renderBars();
    if (i < 0) { drawStops(); return; }
    const v = V[i];
    if (zoom) zoomTo(v.u);
    $('sea-photo').src = v.img; $('sea-photo').alt = who(v);
    $('sea-kicker').textContent = t('kicker');
    $('sea-name').textContent = who(v);
    $('sea-life').textContent = v.life;
    $('sea-nat').textContent = en() ? v.nat_en : v.nat_zh;
    $('sea-title').textContent = nm(v);
    $('sea-title').style.borderColor = v.color;
    const meta = $('sea-meta'); meta.textContent = '';
    for (const [k, val] of [['years', v.from + (v.to !== v.from ? ' — ' + v.to : '')], ['sponsor', en() ? v.sponsor_en : v.sponsor_zh], ['ship', en() ? v.ship_en : v.ship_zh]]) {
      if (!val) continue;
      const dt = document.createElement('dt'); dt.textContent = t(k); const dd = document.createElement('dd'); dd.textContent = val; meta.append(dt, dd);
    }
    const kw = $('sea-kw'); kw.textContent = '';
    for (const w of (en() ? v.kw_en : v.kw_zh) || []) { const s = document.createElement('span'); s.textContent = w; kw.appendChild(s); }
    $('sea-sum').textContent = en() ? v.sum_en : v.sum_zh;
    const wk = $('sea-wiki'); wk.href = HX.wikiUrl(v.wiki_zh, v.wiki_en); wk.textContent = (en() ? v.who_en : v.who_zh) + ' · ' + HX.ui('wiki');
    $('sea-stops-h').textContent = t('stops');
    const ol = $('sea-stops-list'); ol.textContent = ''; let n = 0;
    v.stops.forEach((s, j) => {
      if (!s.d) return; n++;
      const li = document.createElement('li'); li.dataset.j = j;
      const a = document.createElement('span'); a.className = 'n'; a.textContent = n; a.style.borderColor = v.color;
      const b = document.createElement('div');
      const h = document.createElement('div'); h.className = 'h';
      const pl = document.createElement('b'); pl.textContent = en() ? s.en : s.zh;
      const dt = document.createElement('span'); dt.className = 'd'; dt.textContent = fmtD(s.d);
      h.append(pl, dt); b.appendChild(h);
      const note = en() ? s.ne : s.nz;
      if (note) { const p = document.createElement('div'); p.className = 'note'; p.textContent = note; b.appendChild(p); }
      li.append(a, b);
      if (cursorYear !== null && yOf(s) > cursorYear) li.classList.add('future');
      li.addEventListener('click', () => pickStop(j, true));
      ol.appendChild(li);
    });
    $('sea-stop').hidden = true;
    $('sea-prev').textContent = t('prev'); $('sea-next').textContent = t('next');
    $('panel-sea').scrollTop = 0;
    drawStops(); setYearText();
  }
  function pickStop(j, pan) {
    const v = V[sel]; stopSel = j;
    if (pan) {
      const [x, y] = P(v.u[j]); const [vx, vy, w, h] = vb;
      let cx = x; const c0 = vx + w / 2; cx += Math.round((c0 - x) / W360) * W360;
      const nw = Math.min(w, 900), nh = h * nw / w;
      setVB([cx - nw / 2, y - nh / 2, nw, nh]);
    }
    drawStops();
    document.querySelectorAll('#sea-stops-list li').forEach((li) => li.classList.toggle('on', +li.dataset.j === j));
    const li = document.querySelector(`#sea-stops-list li[data-j="${j}"]`);
    if (li && !pan) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  $('sea-prev').onclick = () => select((sel - 1 + V.length) % V.length, true);
  $('sea-next').onclick = () => select((sel + 1) % V.length, true);

  function renderIntro() {
    $('sea-intro-k').textContent = t('intro_k'); $('sea-intro-h').textContent = t('intro_h'); $('sea-intro-p').textContent = t('intro_p');
    const ol = $('sea-list'); ol.textContent = '';
    V.forEach((v, i) => {
      const li = document.createElement('li');
      const y = document.createElement('span'); y.className = 'y'; y.textContent = v.from; y.style.color = v.color;
      const b = document.createElement('span');
      const n = document.createElement('b'); n.textContent = who(v);
      const s = document.createElement('span'); s.className = 'muted'; s.textContent = ' · ' + nm(v);
      b.append(n, s); li.append(y, b);
      if (!inEra(v)) li.classList.add('future');
      li.addEventListener('click', () => select(i, true));
      ol.appendChild(li);
    });
  }

  // ---------- 时间轴 ----------
  const Y0 = 1400, Y1 = 1850;
  const tl = $('sea-tl');
  const xOfY = (y) => (y - Y0) / (Y1 - Y0) * 100;
  function renderRuler() {
    const r = $('sea-ruler'); r.textContent = '';
    for (let y = Y0; y <= Y1; y += 10) {
      const d = document.createElement('div'); d.className = 'sea-tick' + (y % 50 ? '' : ' big'); d.style.left = xOfY(y) + '%'; r.appendChild(d);
      if (y % 50 === 0) { const s = document.createElement('span'); s.className = 'sea-tl-y'; s.textContent = y; s.style.left = xOfY(y) + '%'; r.appendChild(s); }
    }
  }
  function renderBars() {
    const box = $('sea-bars'); box.textContent = '';
    const W = tl.clientWidth || 1000, mob = window.MOB && MOB.is(), RH = mob ? 9 : 24;  // 手机：只画色条，不写名字
    const rows = [];
    const order = V.map((v, i) => i).sort((a, b) => V[a].from - V[b].from);
    for (const i of order) {
      const v = V[i];
      const x = xOfY(v.from) / 100 * W, w = Math.max(5, (v.to - v.from + 1) / (Y1 - Y0) * W);
      const lab = shortWho(v), lw = mob ? 0 : HX.textW ? HX.textW(lab, 12) + 10 : lab.length * 12 + 10;
      const flip = x + w + lw > W;  // 太靠右时把名字放在色条左边
      const start = flip ? x - lw : x, end = flip ? x + w : x + w + lw;
      let r = rows.findIndex((e) => e < start - 4); if (r < 0) { r = rows.length; rows.push(0); }
      rows[r] = end;
      const b = document.createElement('div'); b.className = 'sea-bar' + (i === sel ? ' on' : '') + (inEra(v) ? '' : ' future');
      b.style.left = (flip ? x - lw : x) + 'px'; b.style.top = (r * RH) + 'px';
      if (flip) b.classList.add('flip');
      const c = document.createElement('i'); c.style.width = w + 'px'; c.style.background = v.color;
      const l = document.createElement('span'); l.textContent = lab;
      b.append(c, l); b.title = nm(v) + ' · ' + v.from + (v.to !== v.from ? '—' + v.to : '');
      b.addEventListener('click', (e) => { e.stopPropagation(); select(i, true); });
      box.appendChild(b);
    }
    box.style.height = rows.length * RH + 'px';
    tl.style.height = (34 + rows.length * RH + 6) + 'px';
    $('sea-cursor').hidden = cursorYear === null;
    if (cursorYear !== null) $('sea-cursor').style.left = xOfY(cursorYear) + '%';
  }
  function setYearText() {
    $('year-text').textContent = cursorYear !== null ? (en() ? 'AD ' + cursorYear : '公元 ' + cursorYear + ' 年') : (sel >= 0 ? (en() ? '' : '') + V[sel].from + (V[sel].to !== V[sel].from ? ' — ' + V[sel].to : '') : t('allYr'));
    $('sea-yr').textContent = cursorYear !== null ? T.upto(cursorYear)[en() ? 1 : 0] : '';
    $('sea-all').classList.toggle('active', cursorYear === null);
  }
  function setYear(y, autoSel) {
    cursorYear = y === null ? null : Math.max(Y0, Math.min(Y1, Math.round(y)));
    if (autoSel && cursorYear !== null) {
      // 选中该年正在进行的航行；没有就选最近开始的
      let best = -1;  // 只在本年代的航行中挑
      V.forEach((v, i) => { if (inEra(v) && (best < 0 || v.from > V[best].from || (v.from === V[best].from && v.to >= cursorYear))) best = i; });
      const on = V.findIndex((v) => v.from <= cursorYear && cursorYear <= v.to);
      const pick = on >= 0 ? on : best;
      if (pick !== sel) { if (pick >= 0) select(pick, true); else select(-1); }
    }
    styleRoutes(); renderBars(); renderIntro(); drawStops(); setYearText();
    if (sel >= 0) document.querySelectorAll('#sea-stops-list li').forEach((li) => li.classList.toggle('future', cursorYear !== null && yOf(V[sel].stops[+li.dataset.j]) > cursorYear));
  }
  tl.addEventListener('click', (e) => {
    const r = tl.getBoundingClientRect(); stopPlay();
    setYear(Y0 + (e.clientX - r.left) / r.width * (Y1 - Y0), true);
  });
  $('sea-all').onclick = () => { stopPlay(); setYear(null); select(-1); setVB(home()); };

  let timer = null;
  function stopPlay() { if (timer) { clearInterval(timer); timer = null; } $('sea-play').textContent = '▶'; }
  $('sea-play').onclick = () => {
    if (timer) { stopPlay(); return; }
    let y = cursorYear === null || cursorYear >= Y1 ? Y0 : cursorYear;
    setYear(y, true); $('sea-play').textContent = '❚❚';
    timer = setInterval(() => {
      // 有航行的年份走慢一点
      y += 1; if (y > Y1) { stopPlay(); return; }
      const active = V.some((v) => v.from <= y && y <= v.to);
      const starting = V.some((v) => v.from === y);
      if (!active && !starting) { setYear(y, false); return; }
      setYear(y, true);
    }, 160);
  };

  // ---------- 图例：航线颜色按资助国区分 ----------
  const NATIONS = [['cn', '明朝', 'Ming China', '#c0392b'], ['pt', '葡萄牙', 'Portugal', '#1f8a5b'], ['es', '西班牙', 'Spain', '#d9a21b'],
    ['en', '英格兰 / 英国', 'England / Britain', '#2f5d9e'], ['fr', '法国', 'France', '#8150b0'], ['nl', '荷兰', 'Dutch Republic', '#e5782a'], ['ru', '俄国', 'Russia', '#8a5a3c']];
  function drawLegend() {
    let lg = $('sea-legend');
    if (!lg) { lg = document.createElement('div'); lg.id = 'sea-legend'; $('sea-wrap').appendChild(lg); }
    lg.textContent = '';
    const h = document.createElement('div'); h.className = 'lg-h'; h.textContent = en() ? 'Sponsoring nation' : '航线颜色 = 资助国'; lg.appendChild(h);
    for (const [, zh, enN, c] of NATIONS) {
      const r = document.createElement('div'); const i = document.createElement('i'); i.style.background = c;
      r.append(i, document.createTextNode(en() ? enN : zh)); lg.appendChild(r);
    }
  }

  // ---------- 对外接口 ----------
  let built = false;
  function show() {
    if (!built) { drawBase(); drawRoutes(); renderRuler(); built = true; }
    $('dynasty-badge').hidden = true;
    if (!vb) setVB(home()); else scaleText();
    refresh();
  }
  function refresh() {
    drawLegend();
    $('sea-all').textContent = t('all'); $('sea-hint').textContent = t('hint');
    renderIntro(); renderBars(); styleRoutes();
    if (sel >= 0) { const s = stopSel, keep = vb; select(sel, false); setVB(keep); if (s >= 0) pickStop(s, false); }
    else drawStops();
    setYearText();
  }
  function hide() { stopPlay(); }
  window.addEventListener('resize', () => { if (document.body.dataset.view === 'sea') { renderBars(); if (vb) setVB(fit(vb)); } });
  window.SEA = { show, hide, refresh, select: (id) => select(V.findIndex((v) => v.id === id), true) };
})();
