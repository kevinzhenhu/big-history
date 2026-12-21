/* 文人墨客：在中国地图上画出文人的人生行迹。点地点看当时年龄和在那里写的作品；右侧列出作品编年。 */
(function () {
  'use strict';
  const HX = window.HX, $ = (id) => document.getElementById(id);
  const L = window.LIT || [];
  const NS = 'http://www.w3.org/2000/svg';
  const en = () => HX.isEn();
  const svg = $('map-lit');
  const T = {
    kicker: ['文人墨客', 'Literati'], introH: ['文人墨客', 'Poets and Writers'],
    introP: ['从下面的名单或时间轴上点一位文人，地图上会画出他一生走过的地方。点任意一个地点，可以看到他当时的年龄和在那里写下的作品；右侧列出全部作品的编年。',
      'Pick a writer from the list below or the timeline to trace the journey of a lifetime on the map. Click any place to see how old they were and what they wrote there; all their works are listed by year on the right.'],
    works: ['作品编年', 'Works by year'], stops: ['人生行迹', 'Life journey'],
    prev: ['‹ 上一站', '‹ Previous'], next: ['下一站 ›', 'Next ›'],
    all: ['全部文人', 'All writers'], hint: ['点色条选择文人，点地图上的地点看当时的年龄和作品', 'Click a bar to pick a writer; click a place on the map for their age and works there'],
    born: ['生', 'born'], died: ['卒', 'died'], here: ['在此写下', 'Written here'], none: ['', ''],
  };
  const t = (k) => T[k][en() ? 1 : 0];
  const fy = (y) => (y < 0 ? (en() ? -y + ' BCE' : '前' + -y) : String(y));
  const fyFull = (y) => (y < 0 ? (en() ? -y + ' BCE' : '公元前 ' + -y + ' 年') : (en() ? String(y) : y + ' 年'));
  function ageText(p, s) {
    const a = s.y - p.born, b = s.y2 != null ? s.y2 - p.born : null;
    const ap = p.bq || s.q ? (en() ? 'about ' : '约 ') : '';
    if (a <= 0) return en() ? 'born' : '出生';
    if (b !== null && b !== a) return en() ? ap + 'ages ' + a + '–' + b : ap + a + '—' + b + ' 岁';
    return en() ? ap + 'age ' + a : ap + a + ' 岁';
  }
  const yearsText = (s) => fy(s.y) + (s.y2 != null && s.y2 !== s.y ? '—' + fy(s.y2) : '');
  const nm = (p) => (en() ? p.en : p.zh);
  const lifeText = (p) => (p.bq ? (en() ? 'c. ' : '约') : '') + fy(p.born) + ' — ' + (p.dq ? (en() ? 'c. ' : '约') : '') + fy(p.died);

  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  const P = (c) => HX.proj(c);
  const curveOf = (pts) => {
    const f = (n) => n.toFixed(1);
    if (pts.length < 3) return pts.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ',' + f(p[1])).join('');
    let d = 'M' + f(pts[0][0]) + ',' + f(pts[0][1]);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      d += 'C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ',' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' + f(p2[0] - (p3[0] - p1[0]) / 6) + ',' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ',' + f(p2[1]);
    }
    return d;
  };

  // 同一个地方（相距很近）多次到访，合成一个地点
  for (const p of L) {
    p.groups = [];
    p.stops.forEach((s, i) => {
      s.xy = P(s.at); s.i = i;
      let g = p.groups.find((q) => Math.hypot(q.xy[0] - s.xy[0], q.xy[1] - s.xy[1]) < 4);
      if (!g) { g = { xy: s.xy, list: [] }; p.groups.push(g); }
      g.list.push(i); s.g = g;
    });
    p.works = [];
    p.stops.forEach((s, i) => (s.w || []).forEach((w) => p.works.push({ zh: w[0], en: w[1], line: w[2], y: w[3] != null ? w[3] : s.y, s: i })));
    p.works.sort((a, b) => a.y - b.y || a.s - b.s);
  }

  // ---------- 视图 ----------
  let vb = null, built = false, sel = -1, stopSel = -1;
  function bboxOf(pts, padX, padY) {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const w = Math.max(x1 - x0, 60), h = Math.max(y1 - y0, 60), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    return [cx - w / 2 - w * padX, cy - h / 2 - h * padY, w * (1 + 2 * padX), h * (1 + 2 * padY)];
  }
  function fit(box) {
    const r = svg.getBoundingClientRect(); if (!r.width) return box;
    const cov = window.MOB ? MOB.covered(svg) : 0;
    const ar = r.width / (r.height * (1 - cov)); let [x, y, w, h] = box;
    if (w / h > ar) { const nh = w / ar; y -= (nh - h) / 2; h = nh; } else { const nw = h * ar; x -= (nw - w) / 2; w = nw; }
    return [x, y, w, h / (1 - cov)];
  }
  let HOME = null;
  const home = () => fit(HOME);
  function K() { const r = svg.getBoundingClientRect(); return r.width ? vb[2] / r.width : 1; }
  let lbT = null;
  function setVB(b) {
    vb = b; svg.setAttribute('viewBox', b.map((v) => v.toFixed(2)).join(' '));
    scaleText(); clearTimeout(lbT); lbT = setTimeout(placeLabels, 120);
  }
  function scaleText() {
    if (!vb) return;
    const k = K();
    svg.querySelectorAll('[data-fs]').forEach((n) => n.setAttribute('font-size', n.dataset.fs * k));
    svg.querySelectorAll('[data-r]').forEach((n) => n.setAttribute('r', n.dataset.r * k));
    svg.querySelectorAll('.lit-lbl').forEach((n) => n.setAttribute('stroke-width', 3 * k));
    svg.querySelectorAll('[data-dx]').forEach((n) => { n.setAttribute('x', +n.dataset.x + n.dataset.dx * k); n.setAttribute('y', +n.dataset.y + n.dataset.dy * k); });
  }
  function zoomAt(f, cx, cy) {
    const [x, y, w, h] = vb, nw = Math.max(25, Math.min(HOME[2] * 2.5, w * f)), nh = h * nw / w;
    if (cx === undefined) { cx = x + w / 2; cy = y + h / 2; }
    setVB([cx - (cx - x) * nw / w, cy - (cy - y) * nh / h, nw, nh]);
  }
  svg.addEventListener('wheel', (e) => {
    e.preventDefault(); const r = svg.getBoundingClientRect();
    zoomAt(e.deltaY > 0 ? 1.15 : 1 / 1.15, vb[0] + (e.clientX - r.left) / r.width * vb[2], vb[1] + (e.clientY - r.top) / r.height * vb[3]);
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
  $('lit-zoom-in').onclick = () => zoomAt(1 / 1.4);
  $('lit-zoom-out').onclick = () => zoomAt(1.4);
  $('lit-zoom-reset').onclick = () => setVB(sel >= 0 ? fit(bboxOf(L[sel].stops.map((s) => s.xy), 0.12, 0.12)) : home());

  // ---------- 底图与路线 ----------
  function drawBase() {
    // 与"华夏"页同一投影：直接借用那里画好的现代底图（周边国家 + 中国省界）
    $('lit-base').innerHTML = $('layer-world').innerHTML + $('layer-land').innerHTML;
    // 总览：以中国东半部（文人活动最多的地方）为中心
    const all = [];
    for (const p of L) for (const s of p.stops) if (s.at[0] > 95) all.push(s.xy);
    HOME = bboxOf(all, 0.1, 0.1);
    L.forEach((p, i) => {
      const g = el('g', { class: 'lit-route', 'data-i': i }, $('lit-routes'));
      el('path', { d: curveOf(p.stops.map((s) => s.xy)), class: 'hit' }, g);
      el('path', { d: curveOf(p.stops.map((s) => s.xy)), class: 'line', stroke: p.color }, g);
      el('title', {}, g);
      g.addEventListener('click', () => { if (!svg.dataset.dragged) select(i, true); });
    });
  }
  function styleRoutes() {
    $('lit-routes').style.display = sel < 0 ? 'none' : '';  // 全部文人：地图上不画路线，只在右侧列表
    $('lit-routes').querySelectorAll('.lit-route').forEach((g) => {
      const i = +g.dataset.i;
      g.classList.toggle('on', i === sel); g.classList.toggle('dim', sel >= 0 && i !== sel);
      g.querySelector('title').textContent = nm(L[i]) + ' · ' + lifeText(L[i]);
    });
    if (sel >= 0) $('lit-routes').appendChild($('lit-routes').querySelector('[data-i="' + sel + '"]'));
  }

  // ---------- 当时的疆域与城市（随所选人物、地点的年份变化） ----------
  function eraYear() {
    if (sel < 0) return 742;
    const p = L[sel];
    if (stopSel >= 0) return p.stops[stopSel].y;
    const mid = p.stops.find((s) => s.y - p.born >= 30) || p.stops[Math.floor(p.stops.length / 2)];
    return mid.y;
  }
  let eraKey = null;
  function drawEra() {
    const y = eraYear(), B = HX.bordersAt(y);
    const key = (B.key || 'none') + (en() ? 'en' : 'zh') + (B.dyn ? B.dyn.color : '');
    if (key !== eraKey) {
      eraKey = key;
      const gB = $('lit-borders'), gL = $('lit-blabels'); gB.textContent = ''; gL.textContent = '';
      for (const f of B.pols) {
        const pth = el('path', { d: f.d, class: 'polity ' + f.role, fill: f.fill, 'fill-rule': 'evenodd' }, gB);
        el('title', {}, pth).textContent = f.name;
        if (f.at && f.name) {
          const fs = f.role === 'main' ? 16 : f.role === 'neighbor' ? 11 : 12.5;
          const lb = el('text', { x: f.at[0], y: f.at[1], 'data-fs': fs, class: 'b-label ' + f.role }, gL);
          lb.textContent = f.name; if (f.zh) { lb.dataset.nk = f.zh; lb.dataset.nt = 'cn'; }
        }
      }
    }
    const gC = $('lit-cities'); gC.textContent = '';
    for (const [ci, [lon, lat, names]] of (window.LIT_CITIES || []).entries()) {
      const hit = names.find((n) => n[0] <= y && y <= n[1]);
      if (!hit) continue;
      const [x, yy] = P([lon, lat]);
      const g = el('g', { class: 'lit-city' }, gC);
      el('circle', { cx: x, cy: yy, 'data-r': 2.6, class: 'lit-city-dot' }, g);
      const t = el('text', { x, y: yy, 'data-x': x, 'data-y': yy, 'data-dx': 5, 'data-dy': -4, 'data-fs': 11.5, class: 'lit-city-lbl' }, g);
      t.textContent = en() ? hit[3] : hit[2];
      t.dataset.ci = ci; t.dataset.cn = t.textContent;
    }
    const era = $('lit-era');
    era.textContent = (en() ? 'Borders: ' : '疆域：') + (B.dyn ? B.dyn.name + ' · ' : '') + fyFull(y);
    if (B.dyn) era.style.borderColor = B.dyn.color;
    scaleText();
  }

  // ---------- 作品全文（地图左侧弹出） ----------
  function lines(txt, prose) {
    const parts = txt.split('……');
    const out = [];
    parts.forEach((seg, k) => {
      if (k) out.push('……');
      if (prose) { for (const para of seg.split('\n')) if (para.trim()) out.push(para.trim()); return; }
      const m = seg.match(/[^。！？；]+[。！？；」"”]*/g) || [];
      for (const l of m) if (l.trim()) out.push(l.trim());
    });
    return out;
  }
  function openPoem(w) {
    const p = L[sel], s = p.stops[w.s], T0 = (window.LIT_TEXT || {})[w.zh];
    const box = $('lit-poem'); box.textContent = ''; box.hidden = false;
    box.style.borderTopColor = p.color;
    const x = document.createElement('button'); x.className = 'pp-x'; x.textContent = '×'; x.setAttribute('aria-label', en() ? 'Close' : '关闭');
    x.onclick = () => (box.hidden = true);
    const h = document.createElement('h3'); h.textContent = en() ? w.en : '《' + w.zh + '》';
    const sub = document.createElement('div'); sub.className = 'muted';
    sub.textContent = (en() ? p.en + ' · ' + w.zh : p.zh) + ' · ' + fyFull(w.y) + ' · ' + ageText(p, { y: w.y, q: s.q }) + ' · ' + (en() ? s.pe.split(' (')[0] : s.p);
    box.append(x, h, sub);
    if (!T0) return;
    const k1 = document.createElement('div'); k1.className = 'card-kicker sea-h';
    k1.textContent = (en() ? 'Original' : '原文') + (T0.x ? (en() ? ' (excerpt)' : '（节选）') : '');
    const orig = document.createElement('div'); orig.className = 'poem-text' + (T0.p ? ' prose' : '');
    for (const l of lines(T0.t, T0.p)) { const d = document.createElement(T0.p ? 'p' : 'div'); d.textContent = l; orig.appendChild(d); }
    const k2 = document.createElement('div'); k2.className = 'card-kicker sea-h'; k2.textContent = en() ? 'Translation' : (T0.m ? '导读' : '白话译文');
    const tr = document.createElement('div'); tr.className = 'poem-tr';
    for (const para of (en() ? T0.e : T0.b).split('\n')) { const q = document.createElement('p'); q.textContent = para; tr.appendChild(q); }
    box.append(k1, orig, k2, tr);
    box.scrollTop = 0;
  }

  // ---------- 地点 ----------
  function drawStops() {
    const box = $('lit-stops'); box.textContent = '';
    if (sel < 0) return;  // 全部文人：地图保持清爽，只看右侧列表
    if (false) {
      L.forEach((p, i) => {
        const s = p.stops[0], g = el('g', { class: 'lit-stop-g' }, box);
        el('circle', { cx: s.xy[0], cy: s.xy[1], 'data-r': 5, class: 'lit-dot', fill: '#fff', stroke: p.color }, g);
        const lb = el('text', { x: s.xy[0], y: s.xy[1], 'data-x': s.xy[0], 'data-y': s.xy[1], 'data-dx': 8, 'data-dy': 4, 'data-fs': 13, class: 'lit-lbl lit-name' }, g);
        lb.textContent = nm(p); lb.style.fill = p.color;
        g.addEventListener('click', () => { if (!svg.dataset.dragged) select(i, true); });
      });
    } else {
      const p = L[sel];
      p.groups.forEach((gr) => {
        const on = gr.list.includes(stopSel);
        const g = el('g', { class: 'lit-stop-g' + (on ? ' on' : '') }, box);
        el('circle', { cx: gr.xy[0], cy: gr.xy[1], 'data-r': on ? 10 : 8.5, class: 'lit-dot', fill: on ? p.color : '#fff', stroke: p.color }, g);
        const num = el('text', { x: gr.xy[0], y: gr.xy[1], 'data-fs': 9.5, 'dominant-baseline': 'central', 'text-anchor': 'middle', class: 'lit-num' }, g);
        num.textContent = gr.list[0] + 1; if (on) num.style.fill = '#fff';
        const lb = el('text', { x: gr.xy[0], y: gr.xy[1], 'data-x': gr.xy[0], 'data-y': gr.xy[1], 'data-dx': 12, 'data-dy': 4, 'data-fs': 12.5, class: 'lit-lbl' }, g);
        const names = [...new Set(gr.list.map((i) => (en() ? p.stops[i].pe.split(' (')[0].split(',')[0] : p.stops[i].p)))];
        lb.textContent = names.join(' / ') + ' · ' + gr.list.map((i) => ageText(p, p.stops[i]).replace(/^(约 |about )?(ages? )?/, '')).join(en() ? ', ' : '、');
        const tt = el('title', {}, g); tt.textContent = gr.list.map((i) => (i + 1) + '. ' + yearsText(p.stops[i])).join('\n');
        g.addEventListener('click', () => {
          if (svg.dataset.dragged) return;
          const k = gr.list.indexOf(stopSel);
          pickStop(gr.list[(k + 1) % gr.list.length], false);
        });
      });
    }
    scaleText(); placeLabels();
  }
  function placeLabels() {
    const svgR = svg.getBoundingClientRect(), placed = [];
    const hit = (r) => placed.some((q) => r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top);
    placed.push(...[...$('lit-stops').querySelectorAll('.lit-dot')].map((c) => c.getBoundingClientRect()));
    const k = K();
    const gs = [...$('lit-stops').querySelectorAll('.lit-stop-g')];
    gs.sort((a, b) => (b.classList.contains('on') ? 1 : 0) - (a.classList.contains('on') ? 1 : 0));
    const off = sel >= 0 ? 12 : 8;
    for (const g of gs) {
      const lb = g.querySelector('.lit-lbl'); lb.style.display = '';
      const tries = [[off, 4, 'start'], [-off, 4, 'end'], [off, 17, 'start'], [off, -9, 'start'], [-off, 17, 'end'], [-off, -9, 'end']];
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
    // 城市名最后放，挡住别的就不显示
    for (const g of $('lit-cities').querySelectorAll('.lit-city')) {
      const lb = g.querySelector('text'); lb.style.display = '';
      const r = lb.getBoundingClientRect();
      if (hit(r)) { g.style.display = 'none'; continue; }
      g.style.display = ''; placed.push(r);
    }
  }

  // ---------- 右侧卡片 ----------
  function photo(box, p) {
    const info = (window.PEOPLE_INFO || {})[p.en];
    box.className = 'lit-photo'; box.textContent = ''; box.style.backgroundPosition = '';
    if (info && info.i !== undefined) {
      const rows = Math.ceil((Math.max(...Object.values(window.PEOPLE_INFO).map((x) => x.i || 0)) + 1) / 20);
      box.classList.add('sprite');
      box.style.backgroundSize = '2000% ' + rows * 100 + '%';
      box.style.backgroundPosition = (info.i % 20) / 19 * 100 + '% ' + (rows > 1 ? Math.floor(info.i / 20) / (rows - 1) * 100 : 0) + '%';
    } else { box.classList.add('none'); box.textContent = nm(p).slice(0, 1); }
  }
  function workLi(p, w, showPlace) {
    const li = document.createElement('li');
    const s = p.stops[w.s];
    const y = document.createElement('span'); y.className = 'y'; y.textContent = fy(w.y);
    const body = document.createElement('div');
    const ti = document.createElement('b'); ti.textContent = en() ? w.en : '《' + w.zh + '》';
    const meta = document.createElement('span'); meta.className = 'm';
    meta.textContent = ' ' + ageText(p, { y: w.y, q: s.q }) + (showPlace ? ' · ' + (en() ? s.pe.split(' (')[0] : s.p) : '');
    const rd = document.createElement('span'); rd.className = 'read'; rd.textContent = en() ? 'Read ›' : '读全文 ›';
    body.append(ti, meta, rd);
    li.addEventListener('click', (e) => { e.stopPropagation(); if (w.s !== stopSel) pickStop(w.s, true); openPoem(w); });
    if (w.line && !en()) { const q = document.createElement('div'); q.className = 'line'; q.textContent = w.line; body.appendChild(q); }
    if (en()) { const q = document.createElement('div'); q.className = 'line zh'; q.textContent = w.zh + '：' + w.line; body.appendChild(q); }
    li.append(y, body);
    return li;
  }
  function renderCard() {
    const intro = sel < 0;
    $('lit-intro').hidden = !intro; $('lit-card').hidden = intro;
    if (intro) {
      $('lit-intro-k').textContent = t('kicker'); $('lit-intro-h').textContent = t('introH'); $('lit-intro-p').textContent = t('introP');
      const ol = $('lit-list'); ol.textContent = '';
      L.forEach((p, i) => {
        const li = document.createElement('li');
        const c = document.createElement('i'); c.style.background = p.color;
        const n = document.createElement('b'); n.textContent = nm(p);
        const m = document.createElement('span'); m.className = 'm'; m.textContent = (en() ? p.dynEn : p.dyn) + ' · ' + lifeText(p);
        li.append(c, n, m); li.addEventListener('click', () => select(i, true)); ol.appendChild(li);
      });
      return;
    }
    const p = L[sel];
    photo($('lit-photo'), p);
    $('lit-kicker').textContent = en() ? p.dynEn : p.dyn;
    $('lit-name').textContent = nm(p); $('lit-name').style.color = p.color;
    $('lit-life').textContent = lifeText(p);
    $('lit-alias').textContent = en() ? p.aliasEn : p.alias;
    $('lit-sum').textContent = en() ? p.sumEn : p.sum;
    const wk = $('lit-wiki'); wk.href = HX.wikiUrl(p.zh, p.en); wk.textContent = HX.ui('wiki');
    // 当前地点
    const box = $('lit-stop'); box.textContent = '';
    box.hidden = stopSel < 0;
    if (stopSel >= 0) {
      const s = p.stops[stopSel];
      box.style.borderColor = p.color;
      const h = document.createElement('div'); h.className = 'h';
      const n = document.createElement('span'); n.className = 'n'; n.textContent = stopSel + 1; n.style.background = p.color;
      const pl = document.createElement('b'); pl.textContent = en() ? s.pe : s.p;
      h.append(n, pl);
      if (!en()) { const pm = document.createElement('span'); pm.className = 'm'; pm.textContent = '（' + s.pm + '）'; h.appendChild(pm); }
      const when = document.createElement('div'); when.className = 'when';
      when.textContent = (s.y2 != null ? yearsText(s) : fyFull(s.y)) + ' · ' + ageText(p, s);
      const note = document.createElement('p'); note.textContent = en() ? s.ne : s.n;
      box.append(h, when, note);
      const ws = p.works.filter((w) => w.s === stopSel);
      if (ws.length) {
        const k = document.createElement('div'); k.className = 'card-kicker'; k.textContent = t('here');
        const ol = document.createElement('ol'); ol.className = 'lit-works';
        ws.forEach((w) => ol.appendChild(workLi(p, w, false)));
        box.append(k, ol);
      }
      const nav = document.createElement('div'); nav.className = 'ev-nav';
      const pv = document.createElement('button'); pv.textContent = t('prev'); pv.disabled = stopSel === 0; pv.onclick = () => pickStop(stopSel - 1, true);
      const nx = document.createElement('button'); nx.textContent = t('next'); nx.disabled = stopSel === p.stops.length - 1; nx.onclick = () => pickStop(stopSel + 1, true);
      nav.append(pv, nx); box.appendChild(nav);
    }
    // 作品编年
    $('lit-works-h').textContent = t('works') + ' · ' + p.works.length;
    const wl = $('lit-works'); wl.textContent = '';
    p.works.forEach((w) => {
      const li = workLi(p, w, true);
      if (w.s === stopSel) li.classList.add('on');
      wl.appendChild(li);
    });
    // 行迹
    $('lit-stops-h').textContent = t('stops') + ' · ' + p.stops.length;
    const sl = $('lit-stops-list'); sl.textContent = '';
    p.stops.forEach((s, i) => {
      const li = document.createElement('li'); if (i === stopSel) li.classList.add('on');
      const n = document.createElement('span'); n.className = 'n'; n.textContent = i + 1; n.style.borderColor = p.color;
      const b = document.createElement('div');
      const top = document.createElement('div'); top.className = 'h';
      const pl = document.createElement('b'); pl.textContent = en() ? s.pe.split(' (')[0] : s.p;
      const d = document.createElement('span'); d.className = 'd'; d.textContent = yearsText(s) + ' · ' + ageText(p, s);
      top.append(pl, d); b.appendChild(top);
      li.append(n, b); li.addEventListener('click', () => pickStop(i, true)); sl.appendChild(li);
    });
  }

  // ---------- 生卒时间轴 ----------
  const Y0 = -400, Y1 = 1950;
  const xOfY = (y) => (y - Y0) / (Y1 - Y0) * 100;
  function renderRuler() {
    const r = $('lit-ruler'); r.textContent = '';
    for (let y = -400; y <= Y1; y += 50) {
      const d = document.createElement('div'); d.className = 'sea-tick' + (y % 500 ? '' : ' big'); d.style.left = xOfY(y) + '%'; r.appendChild(d);
      if (y % 500 === 0 || (y % 250 === 0 && !(window.MOB && MOB.is()))) {
        const s = document.createElement('span'); s.className = 'sea-tl-y'; s.textContent = fy(y || 1); s.style.left = xOfY(y) + '%'; r.appendChild(s);
      }
    }
  }
  function renderBars() {
    const tl = $('lit-tl'), box = $('lit-bars'); box.textContent = '';
    const W = tl.clientWidth || 1000, mob = window.MOB && MOB.is(), RH = mob ? 18 : 24;
    const rows = [];
    L.map((p, i) => i).sort((a, b) => L[a].born - L[b].born).forEach((i) => {
      const p = L[i];
      const x = xOfY(p.born) / 100 * W, w = Math.max(6, (p.died - p.born) / (Y1 - Y0) * W);
      const lab = nm(p), lw = HX.textW(lab, 12) + 10;
      const flip = x + w + lw > W, start = flip ? x - lw : x, end = flip ? x + w : x + w + lw;
      let r = rows.findIndex((e) => e < start - 4); if (r < 0) { r = rows.length; rows.push(0); }
      rows[r] = end;
      const b = document.createElement('div'); b.className = 'sea-bar' + (i === sel ? ' on' : '') + (flip ? ' flip' : '');
      b.style.left = start + 'px'; b.style.top = r * RH + 'px';
      const c = document.createElement('i'); c.style.width = w + 'px'; c.style.background = p.color;
      const l = document.createElement('span'); l.textContent = lab;
      b.append(c, l); b.title = nm(p) + ' · ' + lifeText(p);
      b.addEventListener('click', (e) => { e.stopPropagation(); select(i, true); });
      box.appendChild(b);
    });
    box.style.height = rows.length * RH + 'px';
    tl.style.height = 34 + rows.length * RH + 6 + 'px';
    const cur = $('lit-cursor');
    cur.hidden = !(sel >= 0 && stopSel >= 0);
    if (!cur.hidden) cur.style.left = xOfY(L[sel].stops[stopSel].y) + '%';
    $('lit-hint').textContent = t('hint');
    const all = $('lit-all'); all.textContent = t('all'); all.classList.toggle('active', sel < 0);
  }
  function setYearText() {
    $('year-text').textContent = sel >= 0 ? (stopSel >= 0 ? fyFull(L[sel].stops[stopSel].y) : lifeText(L[sel])) : (en() ? 'Literati' : '文人墨客');
  }

  // ---------- 选择 ----------
  function select(i, zoom) {
    sel = i; stopSel = -1; $('lit-poem').hidden = true;
    styleRoutes(); renderCard(); renderBars(); setYearText(); drawEra();
    if (zoom) setVB(i >= 0 ? fit(bboxOf(L[i].stops.map((s) => s.xy), 0.12, 0.12)) : home());
    drawStops();
    $('panel-lit').scrollTop = 0;
  }
  function pickStop(i, pan) {
    if (sel < 0) return;
    stopSel = i;
    renderCard(); renderBars(); setYearText(); drawEra(); drawStops();
    const box = $('lit-stop'); if (box && !box.hidden) $('panel-lit').scrollTop = Math.max(0, box.offsetTop - 60);
    if (pan) {
      const [x, y] = L[sel].stops[i].xy, cov = window.MOB ? MOB.covered(svg) : 0;
      if (x < vb[0] + vb[2] * 0.1 || x > vb[0] + vb[2] * 0.9 || y < vb[1] + vb[3] * 0.1 || y > vb[1] + vb[3] * (0.9 - cov)) setVB([x - vb[2] / 2, y - vb[3] * (1 - cov) / 2, vb[2], vb[3]]);
    }
  }

  function show() {
    if (!built) { drawBase(); renderRuler(); built = true; }
    $('dynasty-badge').hidden = true;
    if (sel < 0) { select(0, true); return; }  // 默认显示第一位（屈原）
    if (!vb) setVB(home()); else scaleText();
    refresh();
  }
  function refresh() {
    if (!built) return;
    eraKey = null; $('lit-poem').hidden = true;
    renderRuler(); styleRoutes(); renderCard(); renderBars(); setYearText(); drawEra(); drawStops();
  }
  $('lit-all').addEventListener('click', () => { select(-1, true); if (window.MOB && MOB.is()) $('panel-lit').classList.add('open'); });
  window.addEventListener('resize', () => { if (document.body.dataset.view === 'lit' && vb) { renderBars(); setVB(fit(vb)); } });
  window.LITV = { show, refresh, select: (id) => select(L.findIndex((p) => p.id === id), true) };
})();
