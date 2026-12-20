/* 标签页总控：华夏 / 欧洲 / 北美 / 大航海 / 大事年表 */
(function () {
  'use strict';
  const HX = window.HX;
  const $ = (id) => document.getElementById(id);
  const D2R = Math.PI / 180;

  // 等积圆锥投影（欧洲用）
  function albers(p1d, p2d, lon0d, S) {
    const p1 = p1d * D2R, p2 = p2d * D2R, lon0 = lon0d * D2R;
    const n = (Math.sin(p1) + Math.sin(p2)) / 2, C = Math.cos(p1) ** 2 + 2 * n * Math.sin(p1), rho0 = Math.sqrt(C) / n;
    return ([lon, lat]) => {
      const rho = Math.sqrt(Math.max(0, C - 2 * n * Math.sin(lat * D2R))) / n, th = n * (lon * D2R - lon0);
      return [S * rho * Math.sin(th), -S * (rho0 - rho * Math.cos(th))];
    };
  }
  // 兰伯特方位等积投影（美洲南北跨度大，用这个）
  function azimuthal(lon0d, lat0d, S) {
    const l0 = lon0d * D2R, f0 = lat0d * D2R, sf0 = Math.sin(f0), cf0 = Math.cos(f0);
    return ([lon, lat]) => {
      const l = lon * D2R - l0, f = lat * D2R, cf = Math.cos(f), sf = Math.sin(f), cl = Math.cos(l);
      const k = Math.sqrt(2 / Math.max(1e-9, 1 + sf0 * sf + cf0 * cf * cl));
      return [S * k * cf * Math.sin(l), -S * k * (cf0 * sf - sf0 * cf * cl)];
    };
  }

  // 美洲页面：复制欧洲页面的结构，把 id 里的 eu 换成 am
  (function cloneForAmericas() {
    const els = [...document.querySelectorAll('.view-eu')];
    let anchor = els[els.length - 1];
    for (const el of els) {
      const c = el.cloneNode(true);
      const fix = (n) => {
        if (n.id) n.id = n.id.replace(/(^|-)eu(?=-|$)/g, '$1am');
        if (n.classList && n.classList.contains('view-eu')) { n.classList.remove('view-eu'); n.classList.add('view-am'); }
        if (n.getAttribute && n.getAttribute('for')) n.setAttribute('for', n.getAttribute('for').replace(/(^|-)eu(?=-|$)/g, '$1am'));
      };
      fix(c); c.querySelectorAll('*').forEach(fix);
      c.hidden = true;
      anchor.after(c); anchor = c;
    }
    const m = $('map-am'); if (m) m.setAttribute('aria-label', '北美地图');
  })();
  if (window.MOB) window.MOB.sheets();

  const regions = {
    eu: makeRegion({
      key: 'eu', periods: window.EU_PERIODS, events: window.EU_EVENTS, snaps: () => window.EU_SNAPS, names: window.EU_ZH,
      people: window.EU_PEOPLE, base: () => window.EUROPE_BASE, proj: albers(35, 60, 15, 1000),
      home: [[-12, 30], [45, 30], [-12, 66], [45, 66], [15, 28]],
      segs: [{ from: -800, to: 1800, w: 1 }, { from: 1800, to: 2026, w: 2.2 }], start: -776,
    }),
    am: makeRegion({
      key: 'am', periods: window.AM_PERIODS, events: window.AM_EVENTS, snaps: () => window.AM_SNAPS,
      names: Object.assign({}, window.EU_ZH, window.AM_ZH),
      people: window.AM_PEOPLE, base: () => window.AMERICAS_BASE, proj: azimuthal(-98, 38, 1000),
      home: [[-128, 52], [-58, 48], [-118, 18], [-78, 8], [-100, 68], [-62, 16]],
      segs: [{ from: -1800, to: 1492, w: 1 }, { from: 1492, to: 2026, w: 3.5 }], start: -1200,
    }),
  };
  // 大文件（地图底图、历代疆域）按需加载：第一次点开某个标签页时才下载，首页因此快很多
  const NEED = {
    eu: ['js/europe_map.js', 'js/vendor/europe_borders.js'],
    am: ['js/americas_map.js', 'js/vendor/americas_borders.js'],
    sea: ['js/world_map.js'],
  };
  const loading = {};
  function loadScript(src) {
    return new Promise((ok, fail) => {
      const s = document.createElement('script'); s.src = src; s.async = false;
      s.onload = ok; s.onerror = () => fail(new Error(src)); document.body.appendChild(s);
    });
  }
  function ensure(k) {
    if (!NEED[k]) return Promise.resolve();
    if (!loading[k]) loading[k] = Promise.all(NEED[k].map(loadScript));
    return loading[k];
  }
  function waitNote(k, on) {
    const wrap = document.querySelector('.view-' + k + ' .map-wrap');
    if (!wrap) return;
    let n = wrap.querySelector('.loading-note');
    if (on && !n) { n = document.createElement('div'); n.className = 'loading-note'; n.textContent = HX.isEn() ? 'Loading map…' : '地图加载中…'; wrap.appendChild(n); }
    if (!on && n) n.remove();
  }
  // 首页显示出来后，趁空闲把其他标签页的数据也预先下载好
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
  window.addEventListener('load', () => setTimeout(() => idle(() => ['eu', 'sea', 'am'].reduce((p, k) => p.then(() => ensure(k)).catch(() => {}), Promise.resolve())), 2500));

  const SUB = { lit: 'subLit', cn: 'sub', eu: 'subEu', am: 'subAm', sea: 'subSea', chron: 'subChron' };

  function showView(v) {
    const prev = document.body.dataset.view;
    if (regions[prev]) regions[prev].hide();
    if (prev === 'cn' && v !== 'cn') HX.stopPlay();
    if (prev === 'sea' && v !== 'sea') window.SEA.hide();
    if (prev === 'cn' && v === 'lit') HX.stopPlay();
    document.body.dataset.view = v;
    document.querySelectorAll('.subtab').forEach((t) => t.classList.toggle('active', t.dataset.view === v));
    $('subtabs').hidden = v !== 'cn' && v !== 'lit';
    document.querySelectorAll('.tab').forEach((t) => { const on = t.dataset.view === v || (v === 'lit' && t.dataset.view === 'cn'); t.classList.toggle('active', on); t.setAttribute('aria-selected', on);
      if (on && t.parentNode.scrollWidth > t.parentNode.clientWidth) t.scrollIntoView({ block: 'nearest', inline: 'nearest' }); });
    for (const k of ['cn', 'lit', 'eu', 'am', 'sea', 'chron']) document.querySelectorAll('.view-' + k).forEach((el) => (el.hidden = v !== k));
    $('sub-cn').textContent = HX.ui(SUB[v]);
    const yd = $('year-display');
    yd.classList.toggle('chron-mode', v === 'chron');
    if (v === 'cn') { HX.relayoutChina(); HX.showChinaYear(); }
    else if (v === 'lit') window.LITV.show();
    else if (v === 'chron') { $('dynasty-badge').hidden = true; window.CHRON.show(); }
    else {
      waitNote(v, true);
      ensure(v).then(() => {
        waitNote(v, false);
        if (document.body.dataset.view !== v) return;
        if (regions[v]) regions[v].show(); else if (v === 'sea') window.SEA.show();
      }).catch(() => { const w = document.querySelector('.view-' + v + ' .loading-note'); if (w) w.textContent = HX.isEn() ? 'Could not load the map. Please reload.' : '地图加载失败，请刷新页面。'; });
    }
  }
  document.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => { if (!(t.dataset.view === 'cn' && document.body.dataset.view === 'lit')) showView(t.dataset.view); }));
  document.querySelectorAll('.subtab').forEach((t) => t.addEventListener('click', () => showView(t.dataset.view)));

  window.VIEWS = {
    show: showView,
    refresh() {
      const v = document.body.dataset.view || 'cn';
      $('sub-cn').textContent = HX.ui(SUB[v]);
      if (regions[v] && (!NEED[v] || loading[v])) regions[v].refresh();
      if (v === 'chron') window.CHRON.refresh();
      if (v === 'sea') window.SEA.refresh();
      if (v === 'lit') window.LITV.refresh();
    },
    // 从大事年表跳到某个地区的事件
    open(kind, item) {
      if (kind === 'cn') { showView('cn'); HX.gotoChina(item); return; }
      showView(kind);
      ensure(kind).then(() => { if (item.ev) regions[kind].gotoEvent(item.ev); else regions[kind].gotoYear(item.y); });
    },
  };
  document.body.dataset.view = 'cn';
})();
