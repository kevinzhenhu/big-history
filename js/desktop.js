/* 桌面应用：在 Claude 桌面版里可以把本网站"安装为桌面应用"（有自己的窗口和图标）。
   在浏览器里打开时，顶栏显示"安装桌面应用 / 打开桌面应用"按钮；在应用窗口里则设置窗口大小和图标。
   直接双击本地 index.html 打开时，没有 claude 对象，这里什么也不做。 */
const btn = document.getElementById('app-btn');
const HX = window.HX;

// 应用图标：深青色印章底 + 金色"历""史"二字
async function drawIcon() {
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d');
  try { await document.fonts.load('700 96px "Noto Serif SC"', '历史'); } catch (_) { /* 没有网络字体就用系统宋体 */ }
  const r = 52;
  x.beginPath(); x.moveTo(r, 0); x.arcTo(S, 0, S, S, r); x.arcTo(S, S, 0, S, r); x.arcTo(0, S, 0, 0, r); x.arcTo(0, 0, S, 0, r); x.closePath();
  x.fillStyle = '#12262b'; x.fill();
  x.strokeStyle = '#e9b949'; x.lineWidth = 6; x.strokeRect(30, 30, S - 60, S - 60);
  x.fillStyle = '#e9b949'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '700 92px "Noto Serif SC", "Songti SC", "SimSun", serif';
  x.fillText('历', 96, 98); x.fillText('史', 160, 166);
  x.beginPath(); x.arc(171, 86, 9, 0, Math.PI * 2); x.fill();
  return c.toDataURL('image/png');
}

function label(key) { btn.dataset.i18n = key; btn.textContent = HX.ui(key); btn.hidden = false; }

async function main() {
  if (!window.claude || !window.claude.use) return;
  const desktop = await window.claude.use('desktop');
  if (!desktop) return;
  if (desktop.window) {
    // 已经在桌面应用的窗口里
    desktop.app.dock.setIcon(await drawIcon()).catch(() => {});
    desktop.window.setOptions({ width: 1440, height: 900, minWidth: 960, minHeight: 640, backgroundColor: '#12262b' }).catch(() => {});
    return;
  }
  const offer = (state) => {
    if (state === 'opened' || state === 'cancelled') return;  // 按钮保留
    const canOpen = state === 'installed' && desktop.install.open;
    if (canOpen) label('appOpen');
    else if (state === 'available') label('appInstall');
    else btn.hidden = true;
  };
  btn.addEventListener('click', () => {
    const open = btn.dataset.i18n === 'appOpen';
    desktop.install[open ? 'open' : 'request']().then(offer, () => {});
  });
  offer(await desktop.install.state());
}
main().catch(() => {});
