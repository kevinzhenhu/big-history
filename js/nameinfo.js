/* 地图上的政权、民族、地名：点击名字弹出小卡片（简介 + 图片 + 维基百科链接）。
 * 名字标签带 data-nk（名字）和 data-nt（所属地图：cn / eu / am / sea）。
 * 资料按地图分开放在 js/names_<地图>.js，第一次点击该地图的名字时才加载：
 *   window.NAMEINFO[地图][名字] = [中文条目, 中文简介, 英文条目, 英文简介, 图片序号(-1 = 无)]
 * 简介摘自维基百科对应条目的开头。图片拼在 img/names/s<n>.jpg（每张 8×8 格，每格 120×90）。 */
(function () {
  'use strict';
  window.NAMEINFO = window.NAMEINFO || {};
  const CW = 120, CH = 90, COLS = 8, PER = 64;
  const isEn = () => (window.HX && HX.isEn ? HX.isEn() : false);
  const loading = {};
  function need(tab) {
    if (NAMEINFO[tab]) return Promise.resolve(NAMEINFO[tab]);
    if (!loading[tab]) {
      loading[tab] = new Promise((res) => {
        const s = document.createElement('script');
        s.src = 'js/names_' + tab + '.js';
        s.onload = () => res(NAMEINFO[tab] || {});
        s.onerror = () => { delete loading[tab]; res({}); };
        document.head.appendChild(s);
      });
    }
    return loading[tab];
  }
  const wiki = (lang, title) => 'https://' + lang + '.wikipedia.org/' + (lang === 'zh' ? 'zh-cn/' : 'wiki/') + encodeURIComponent(title.replace(/ /g, '_'));
  const search = (lang, q) => 'https://' + lang + '.wikipedia.org/' + (lang === 'zh' ? 'zh-cn/' : 'wiki/') + 'Special:Search?search=' + encodeURIComponent(q);

  let pop = null, cur = null;
  function close() { if (pop) { pop.remove(); pop = null; cur = null; } }
  function place(anchor) {
    if (!pop) return;
    if (window.MOB && MOB.is()) return;  // 手机上固定在屏幕底部（见 CSS）
    const r = anchor.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    const left = Math.min(window.innerWidth - pw - 10, Math.max(10, r.left + r.width / 2 - pw / 2));
    let top = r.bottom + 10; if (top + ph > window.innerHeight - 10) top = Math.max(10, r.top - ph - 10);
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
  }
  function fill(label, info, tab, key) {
    const en = isEn();
    pop.textContent = '';
    const x = document.createElement('button'); x.className = 'pp-x'; x.textContent = '×'; x.setAttribute('aria-label', en ? 'Close' : '关闭');
    x.addEventListener('click', close);
    const body = document.createElement('div'); body.className = 'pp-body';
    const h = document.createElement('div'); h.className = 'pp-name'; h.textContent = label;
    body.appendChild(h);
    const [zt, zx, et, ex, img] = info || ['', '', '', '', -1];
    const alt = en ? (zt && zt !== label ? zt : '') : (et && et !== label ? et : '');
    if (alt) { const a2 = document.createElement('div'); a2.className = 'pp-alt'; a2.textContent = alt; body.appendChild(a2); }
    const txt = en ? (ex || zx) : (zx || ex);
    const d = document.createElement('p'); d.className = 'pp-desc';
    d.textContent = txt || (en ? 'No summary yet. See Wikipedia for more.' : '暂无简介，可在维基百科查阅。');
    if (!en && !zx && ex) d.lang = 'en';
    body.appendChild(d);
    const a = document.createElement('a'); a.className = 'wiki-link'; a.target = '_blank'; a.rel = 'noopener';
    a.href = en ? (et ? wiki('en', et) : zt ? wiki('zh', zt) : search('en', key)) : (zt ? wiki('zh', zt) : et ? wiki('en', et) : search('zh', label));
    a.textContent = en ? 'Read more on Wikipedia ↗' : '在维基百科阅读 ↗';
    body.appendChild(a);
    pop.appendChild(x);
    if (img >= 0) {
      const ph = document.createElement('div'); ph.className = 'np-photo';
      const s = Math.floor(img / PER), c = img % PER;
      ph.style.backgroundImage = 'url(img/names/s' + s + '.jpg)';
      ph.style.backgroundPosition = (-(c % COLS) * CW) + 'px ' + (-Math.floor(c / COLS) * CH) + 'px';
      ph.setAttribute('role', 'img'); ph.setAttribute('aria-label', label);
      pop.appendChild(ph);
      pop.classList.add('with-img');
    } else pop.classList.remove('with-img');
    pop.appendChild(body);
  }
  function open(el) {
    const key = el.dataset.nk, tab = el.dataset.nt, label = (el.textContent || key).trim();
    if (!key || !tab) return;
    if (cur === tab + '|' + key) { close(); return; }
    close();
    cur = tab + '|' + key;
    pop = document.createElement('div'); pop.className = 'person-pop name-pop'; pop.setAttribute('role', 'dialog');
    const p0 = document.createElement('div'); p0.className = 'pp-body';
    const h0 = document.createElement('div'); h0.className = 'pp-name'; h0.textContent = label;
    const l0 = document.createElement('p'); l0.className = 'pp-desc'; l0.textContent = isEn() ? 'Loading…' : '加载中…';
    p0.append(h0, l0); pop.appendChild(p0);
    document.body.appendChild(pop);
    place(el);
    const mine = pop;
    need(tab).then((data) => {
      if (pop !== mine) return;
      fill(label, data[key], tab, key);
      place(el);
    });
  }

  // 古城：点古地名，显示今天的地名和历代名称（数据见 js/literati_places.js）
  function openCity(el) {
    const i = +el.dataset.ci, c = (window.LIT_CITIES || [])[i];
    if (!c) return;
    const en = isEn(), label = (el.dataset.cn || el.textContent || '').replace(/^★\s*/, '').trim();
    if (cur === 'city|' + i + '|' + label) { close(); return; }
    close();
    cur = 'city|' + i + '|' + label;
    const hist = c[2].find((n) => n[2] === label || n[3] === label);
    const now = (hist && c[4] && c[4][hist[2]]) || c[3] || ['', ''];
    pop = document.createElement('div'); pop.className = 'person-pop name-pop city-pop'; pop.setAttribute('role', 'dialog');
    const x = document.createElement('button'); x.className = 'pp-x'; x.textContent = '×'; x.setAttribute('aria-label', en ? 'Close' : '关闭');
    x.addEventListener('click', close);
    const body = document.createElement('div'); body.className = 'pp-body';
    const h = document.createElement('div'); h.className = 'pp-name'; h.textContent = label;
    const nowEl = document.createElement('div'); nowEl.className = 'cp-now';
    const k = document.createElement('span'); k.className = 'cp-k'; k.textContent = en ? 'Today' : '今';
    const v = document.createElement('span'); v.textContent = en ? now[1] : now[0];
    nowEl.append(k, v);
    body.append(h, nowEl);
    const names = [];
    for (const n of c[2]) { const t = en ? n[3] : n[2]; if (names[names.length - 1] !== t) names.push(t); }
    if (names.length > 1) {
      const d = document.createElement('p'); d.className = 'pp-desc cp-hist';
      d.textContent = (en ? 'Names through history: ' : '历代名称：') + names.join(' → ');
      body.appendChild(d);
    }
    pop.append(x, body);
    document.body.appendChild(pop);
    place(el);
  }

  // 地图本身会抓住指针来拖动，所以这里自己判断“点了一下名字”：按下和抬起位置几乎不动、时间不长、只有一根手指
  let down = null;
  document.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary) { down = null; return; }  // 第二根手指 = 双指缩放，不算点击
    const t = e.target.closest && e.target.closest('[data-nk],[data-ci]');
    down = t ? { el: t, x: e.clientX, y: e.clientY, t: Date.now() } : null;
    if (pop && !pop.contains(e.target) && !t) close();
  }, true);
  const up = (e) => {
    if (!down || !e.isPrimary) return;
    if (e.type !== 'pointerup') { down = null; return; }
    const d = down; down = null;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6 || Date.now() - d.t > 700) return;
    if (d.el.dataset.ci != null) openCity(d.el); else open(d.el);
  };
  document.addEventListener('pointerup', up, true);
  document.addEventListener('pointercancel', up, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  window.NAMECARD = { open, openCity, close };
})();
