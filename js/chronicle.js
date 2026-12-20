/* 大事年表：按年份把中国、欧洲、美洲的大事并排列出 */
(function () {
  'use strict';
  const HX = window.HX;
  const $ = (id) => document.getElementById(id);
  const en = () => HX.isEn();
  const COLS = ['cn', 'eu', 'am'];
  let built = false;

  // 某一年所在的朝代 / 时期
  function eraFinder(list, nameOf) {
    return (y) => { let hit = null; for (const p of list) if (p.from <= y && y <= p.to) hit = p; return hit ? { name: nameOf(p0(hit)), color: hit.color, key: hit } : null; };
    function p0(x) { return x; }
  }
  const dynOf = eraFinder(window.DYNASTIES, (d) => (en() && window.EN_TEXT && EN_TEXT.dynasties && EN_TEXT.dynasties[d.name] ? EN_TEXT.dynasties[d.name].name : d.name));
  const euOf = eraFinder(window.EU_PERIODS, (p) => (en() ? p.en : p.zh));
  const amOf = eraFinder(window.AM_PERIODS, (p) => (en() ? p.en : p.zh));
  const ERA = { cn: dynOf, eu: euOf, am: amOf };

  function regionItems(events, annals) {
    const out = (annals || []).map(([y, zh, enT]) => ({ y, text: en() ? enT : zh, lvl: 2 }));
    for (const e of events) {
      const span = e.endYear != null && e.endYear !== e.year ? (en() ? ' (to ' + HX.fmtShort(e.endYear) + ')' : '（至' + HX.fmtShort(e.endYear) + '）') : '';
      out.push({ y: e.year, text: (en() ? e.en : e.zh) + span, lvl: e.t === 2 ? 2 : 1, ev: e, zh: e.zh, en: e.en });
    }
    return out;
  }

  function collect() {
    const by = new Map();
    const add = (col, it) => {
      if (!by.has(it.y)) by.set(it.y, { cn: [], eu: [], am: [] });
      by.get(it.y)[col].push(it);
    };
    HX.chinaChron().filter((it) => it.kind !== 'dyn').forEach((it) => add('cn', it));
    regionItems(window.EU_EVENTS, window.EU_ANNALS).forEach((it) => add('eu', it));
    regionItems(window.AM_EVENTS, window.AM_ANNALS).forEach((it) => add('am', it));
    for (const v of by.values()) for (const c of COLS) v[c].sort((a, b) => a.lvl - b.lvl);
    return by;
  }

  const yearLabel = (y) => (en() ? (y < 0 ? -y + ' BC' : 'AD ' + y) : (y < 0 ? '前' + -y : String(y)));

  function render() {
    const by = collect();
    const onlyEv = $('ch-only').checked, onlyMajor = $('ch-major').checked;
    const minY = Math.min(window.DYNASTIES[0].from, window.EU_PERIODS[0].from, window.AM_PERIODS[0].from);
    const maxY = 2026;
    const body = $('ch-body'); body.textContent = '';
    const frag = document.createDocumentFragment();
    const lastEra = { cn: null, eu: null, am: null };
    const LBL = { cn: HX.ui('chCn'), eu: HX.ui('chEu'), am: HX.ui('chAm') };
    let rows = 0;
    for (let y = minY; y <= maxY; y++) {
      if (y === 0) continue;
      const v = by.get(y);
      const items = v ? { cn: v.cn.filter((i) => !onlyMajor || i.lvl < 2), eu: v.eu.filter((i) => !onlyMajor || i.lvl < 2), am: v.am.filter((i) => !onlyMajor || i.lvl < 2) } : { cn: [], eu: [], am: [] };
      const eras = { cn: ERA.cn(y), eu: ERA.eu(y), am: ERA.am(y) };
      const newEra = COLS.some((c) => eras[c] && eras[c].key !== lastEra[c]);
      const has = newEra || items.cn.length + items.eu.length + items.am.length > 0;
      if (onlyEv && !has) continue;
      const row = document.createElement('div'); row.className = 'ch-row'; row.dataset.y = y;
      const yc = document.createElement('div'); yc.className = 'ch-y'; yc.textContent = yearLabel(y); row.appendChild(yc);
      for (const c of COLS) {
        const cell = document.createElement('div'); cell.className = 'ch-c'; cell.dataset.lbl = LBL[c];
        const era = eras[c];
        if (era && era.key !== lastEra[c]) {
          lastEra[c] = era.key;
          const chip = document.createElement('span'); chip.className = 'ch-era'; chip.style.background = era.color; chip.textContent = era.name;
          cell.appendChild(chip);
        }
        for (const it of items[c]) {
          const s = document.createElement('a'); s.href = '#'; s.className = 'ch-i' + (it.lvl === 1 ? ' major' : it.lvl === 1.5 ? ' mid' : '') + (it.period ? ' period' : '');
          s.textContent = it.text;
          s.addEventListener('click', (e) => { e.preventDefault(); window.VIEWS.open(c, it); });
          const line = document.createElement('span'); line.className = 'ch-line';
          const wk = document.createElement('a'); wk.className = 'ch-wiki'; wk.target = '_blank'; wk.rel = 'noopener'; wk.textContent = '↗';
          wk.title = HX.ui('wiki'); wk.href = HX.wikiUrl(it.zh || it.text, it.en || it.text);
          line.append(s, wk); cell.appendChild(line);
        }
        if (!cell.firstChild) cell.classList.add('empty');  // 手机上空格子不占地方
        row.appendChild(cell);
      }
      frag.appendChild(row); rows++;
    }
    body.appendChild(frag);
    $('ch-count').textContent = en() ? rows + ' years' : '共 ' + rows + ' 个年份';
  }

  function jump(y) {
    const rows = [...$('ch-body').children];
    let best = null;
    for (const r of rows) { if (+r.dataset.y <= y) best = r; else break; }
    best = best || rows[0];
    if (!best) return;
    // 表格行是按需渲染的（content-visibility），先跳一次，等附近行排好版再校正一次
    best.scrollIntoView({ block: 'start' });
    requestAnimationFrame(() => requestAnimationFrame(() => best.scrollIntoView({ block: 'start' })));
    best.classList.add('flash'); setTimeout(() => best.classList.remove('flash'), 1400);
  }

  function build() {
    built = true;
    $('ch-only').addEventListener('change', render);
    $('ch-major').addEventListener('change', render);
    $('ch-jump').addEventListener('change', (e) => { const v = parseInt(e.target.value, 10); if (!isNaN(v)) jump(v); e.target.value = ''; });
    document.querySelectorAll('#ch-quick button').forEach((b) => b.addEventListener('click', () => jump(+b.dataset.y)));
  }

  window.CHRON = {
    show() { if (!built) build(); render(); },
    refresh() { if (built) render(); },
  };
})();
