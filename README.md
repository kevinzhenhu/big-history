# 历·史 — 世界历史地图

版本 1.0（2026 年 12 月 20 日）· 开发者：Kevin Hu（胡祯）

Copyright © 2026 Kevin Hu. 本站整体按 GPL-3.0 发布（见 LICENSE.txt）；转载或分享请注明出处。

## 怎么打开
双击 `index.html` 用浏览器打开即可，不需要联网。

## 功能
- **三根时间轴**：年份刻度、朝代、重大事件。点击或拖动任何一根都能选年份；点大事件会跳到那一年。
- 时间轴可以用“时间轴 ＋/－”放大，最细能看到逐年刻度。夏、商、西周那段做了压缩显示（斜纹部分）。
- **历代疆域**：前 403 年（战国）到 1949 年，按阶段自动切换疆域图。更早的时期暂时没有疆域数据。
- **地图上的事件**：17 件重大事件的地点一直显示（红圈，还没发生的是灰圈）；橙色小菱形是“本阶段大事”，在右侧列表里也能点。
- **周边国家名称**随年代变化（如 日本（平安）→ 日本（镰仓幕府））；数据在 `js/neighbors.js`，可自行增改。
- 字体为楷书（霞鹜文楷，联网时加载；离线时用系统自带楷体）。
- 左上角可以开关：历代疆域 / 现代省界 / 阶段事件。
- 键盘：←→ 逐年移动（按住 Shift 一次 10 年），空格播放/暂停。网址后加 `#1644` 可直接打开到那一年。

- 右上角 **EN / 中文** 切换中英文；顶部 **华夏 / 欧洲** 两个标签页（欧洲页目前只有底图和空框架）。

## 文件说明
- `js/data_en.js`：中文内容对应的英文（朝代、事件、周边国名、省名）。新增中文内容时在这里补英文。
- `js/europe.js`、`js/europe_map.js`：欧洲标签页（底图来自 Natural Earth，公有领域）。
- `js/data.js`：**你自己的内容**（朝代、17 件重大事件）。以后加内容改这里。
- `js/app.js`、`css/style.css`、`index.html`：程序与样式。
- `js/china_map.js`：现代中国省界（Apache ECharts 地图数据，Apache-2.0）。
- `js/vendor/jiangshan_borders.js`：历代政权疆域轮廓，摘自「江山时序」。
- `js/vendor/jiangshan_periods.js`：疆域分期和阶段事件，摘自「江山时序」。

## 版权与许可（重要）
疆域和阶段事件数据来自 [江山时序 Jiangshan Atlas](https://github.com/DeanChensj/jiangshan-map)，许可是 **GPL-3.0**。
因此整个网站也必须按 GPL-3.0 开源发布（见 `LICENSE`），并在页面上保留指向原项目的链接，注明本站是基于其数据的非官方衍生作品。
欧洲和美洲的历代疆域数据来自 [historical-basemaps](https://github.com/aourednik/historical-basemaps)（A. Ourednik 等，GPL-3.0）。
这些来源说明保留在本文件、`LICENSE.txt` 以及各数据文件开头的注释里；网页界面上不显示。
原项目里来自 CHGIS 的“府州郡”边界不允许转载，本站**没有**包含这部分数据。

## 怎么加一个大事件
打开 `js/data.js`，在 `MAJOR_EVENTS` 里照着格式加一条：
```
{ name: "赤壁之战", year: 208, place: "赤壁（今湖北赤壁）", coord: [113.90, 29.72],
  desc: "孙权、刘备联军在赤壁大败曹操……" },
```
公元前写负数；`coord` 是 [经度, 纬度]。

## 大航海（v12）
- 航线与停靠日期：js/voyages_data.js（根据公开史料整理，日期为大致年月）。
- 世界陆地轮廓：Natural Earth 1:110m（公有领域，经 world-atlas）。
- 航海家肖像：img/voy/，缩小自维基共享资源（Wikimedia Commons）上的图片；多数为公有领域的历史画像，郑和像为雕像照片（Commons 文件 "Zheng He statue (cropped).jpg"，按其页面所示许可使用）。
- 关键人物照片与一句话简介：img/people.jpg（拼图）、js/people_info.js，摘自维基百科（文字 CC BY-SA 4.0；照片缩小自维基共享资源，多为公有领域）。

## 地图名字卡片
- js/names_cn.js、names_eu.js、names_am.js、names_sea.js：地图上政权、民族、地名的简介，摘自维基百科对应条目开头（CC BY-SA 4.0），每张卡片都链接回原条目。
- img/names/s*.jpg：维基共享资源（Wikimedia Commons）上对应条目的缩略图拼图，各图版权归原作者，按其各自许可使用。

## 古城古今地名（v1.1）
华夏地图（和文人墨客地图）上的古城按年份显示当时的名称；点一下古地名，弹出今天的地名和历代名称。数据在 `js/literati_places.js`（第 4 项为今地名，第 5 项为个别古名的单独说明）。右上角“古城”开关可隐藏。
