/* 手机屏幕：双指缩放地图；右侧介绍栏变成从底部拉起的卡片。
   电脑上这些都不起作用（卡片把手只在窄屏显示，双指缩放只认触摸）。 */
(function () {
  const mq = window.matchMedia('(max-width: 760px)');
  const MOB = (window.MOB = { is: () => mq.matches });

  // ---------- 双指缩放 ----------
  // opts.zoomAt(倍数, svgX, svgY)：以某点为中心缩放；opts.shift(dx, dy)：平移视图（SVG 坐标）；opts.cancel()：取消单指拖动
  MOB.pinch = function (svg, opts) {
    const pts = new Map();
    let last = null;
    const toSvg = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    const two = () => {
      const [a, b] = [...pts.values()];
      return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    };
    svg.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size >= 2) {
        e.stopImmediatePropagation();
        try { svg.setPointerCapture(e.pointerId); } catch (_) { /* 已经松手 */ }
        opts.cancel();
        last = two();
      }
    }, true);
    svg.addEventListener('pointermove', (e) => {
      const p0 = pts.get(e.pointerId);
      if (!p0) return;
      p0.x = e.clientX; p0.y = e.clientY;
      if (pts.size < 2 || !last) return;
      e.stopImmediatePropagation();
      opts.cancel();
      const n = two();
      const p = toSvg(last.x, last.y);
      opts.zoomAt(last.d / n.d, p.x, p.y);
      const q = toSvg(n.x, n.y);
      opts.shift(p.x - q.x, p.y - q.y);
      last = n;
    }, true);
    const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) last = null; };
    svg.addEventListener('pointerup', up, true);
    svg.addEventListener('pointercancel', up, true);
  };
  // 地图下方被底部卡片挡住的比例（0～1），用来把选中的地点放到没被挡住的地方
  MOB.covered = function (svg) {
    if (!mq.matches) return 0;
    const st = svg.closest('main'), p = st && st.querySelector(':scope > aside');
    if (!p) return 0;
    const r = svg.getBoundingClientRect(), pr = p.getBoundingClientRect();
    return r.height ? Math.min(0.8, Math.max(0, (r.bottom - pr.top) / r.height)) : 0;
  };
  // iPhone Safari 的整页缩放手势：在地图上不要触发
  document.addEventListener('gesturestart', (e) => { if (e.target.closest && e.target.closest('svg')) e.preventDefault(); });

  // ---------- 底部卡片 ----------
  function sheet(p) {
    const h = document.createElement('button');
    h.type = 'button'; h.className = 'sheet-handle'; h.innerHTML = '<i></i>';
    h.setAttribute('aria-label', '展开 / 收起');
    p.prepend(h);
    const set = (open) => { p.classList.toggle('open', open); if (!open) p.scrollTop = 0; };
    let sy = null, swiped = false;
    h.addEventListener('pointerdown', (e) => { sy = e.clientY; swiped = false; h.setPointerCapture(e.pointerId); });
    h.addEventListener('pointermove', (e) => {
      if (sy === null || swiped || Math.abs(e.clientY - sy) < 24) return;
      swiped = true; set(e.clientY < sy);
    });
    h.addEventListener('pointerup', () => { sy = null; });
    h.addEventListener('pointercancel', () => { sy = null; });
    h.addEventListener('click', () => { if (swiped) { swiped = false; return; } set(!p.classList.contains('open')); });
    // 收起时点标题也能展开
    p.addEventListener('click', (e) => {
      if (MOB.is() && !p.classList.contains('open') && e.target.closest('h2, .card-kicker, .sea-who')) set(true);
    });
  }
  MOB.sheets = () => ['panel', 'panel-lit', 'panel-eu', 'panel-am', 'panel-sea'].forEach((id) => {
    const p = document.getElementById(id);
    if (p && !p.querySelector(':scope > .sheet-handle')) sheet(p);
  });
})();
