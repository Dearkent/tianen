# 四时五季时钟 RC9.1 · 真实 Chrome 浏览器验收报告

验收日期：2026-12-12
源文件：`四时五季活法时钟-RC91-浏览器验收.html`
分支：`feature/living-clock-rc81`
验收设备：授权 MacBook-Air-2.local，macOS，Google Chrome Headless；通过 Chrome DevTools Protocol (CDP) 进行实际浏览器设备模拟和 DOM 操作。
测试副本仅放在授权电脑临时目录 `/Users/ASUS1/rc90-clock-qa.html`。不涉及用户其他工程，也未发布生产。

## 真实截图已生成

授权电脑测试文件：
- `/Users/ASUS1/rc91-desktop.png` — 1440×900
- `/Users/ASUS1/rc91-mobile390.png` — 390×844（Chrome 设备模拟）
- `/Users/ASUS1/rc91-mobile320.png` — 320×568（Chrome 设备模拟）

注意这些路径为**授权电脑本地文件**，不是 GitHub 附件，用户从 GitHub 点击不会自动看到图片。截图不是 mockup，不是 AI 生成效果图。

## 发现与修复

| 优先级 | 问题 | 证据 | 修复结果 |
|---|---|---|---|
| P0 | 320px 窄屏出现横向溢出 | RC9.0 CDP 指标：innerWidth=359、clientWidth=320、document scrollWidth=359 | RC9.1 添加 grid min-width:0 / panel width:100% 及窄屏样式；重测 innerWidth=scrollWidth=clientWidth=320，PASS |
| P0 | 点击节气会因丢失秒数落在交节前，显示上一节气 | RC9.0 点击第3个节气按钮应为立春，实测显示“大寒” | RC9.1 交节选择进入事件后一分钟；重测显示“立春 · 初候 · 东风解冻”，PASS |
| P1 | 前一/后一时辰跨午夜只变时刻，不变日期 | 源码审计发现 minute 模1440回卷但 dateValue 未更新 | RC9.1 增加前后日期进退；重测 2026-12-31 23:30→2027-01-01 01:30→2026-12-31 23:30，PASS |

## RC9.1 实机浏览器重新测试结果

| 场景 | 浏览器读数 | 结论 |
|---|---|---|
| 桌面1440×900 | innerWidth/scrollWidth=1440；SVG宽536px；节气按钮24 | PASS |
| 移动390×844 | innerWidth/scrollWidth=390；SVG宽348px；节气按钮24 | PASS |
| 窄屏320×568 | innerWidth/scrollWidth=320；SVG宽282px；节气按钮24 | PASS |
| 主题切换 | `data-theme=celestial` | PASS |
| 立体观察 | `data-display=relief` | PASS |
| 展开历盘 | `data-expanded=true` | PASS |
| 土寄四季 | 已触发，当前显示冬/水/肾（该日期未处于交季前18日） | PASS（按钮操作），全年所有边界尚待补测 |
| 点击立春 | term=立春；hou=立春·初候·东风解冻 | PASS |
| 跨日时辰 | 2026-12-31 23:30→2027-01-01 01:30→回退成功 | PASS |
| 年轮实际鼠标拖动 | 年轮拖动由12月选择到2026-07-03，切换手动观察 | PASS |
| 时辰环实际鼠标拖动 | 时针转到06:00，手动模式生效 | PASS |
| 浏览器运行时异常 | CDP Runtime.exceptionThrown 数组空 | PASS |

## 仍待 RC9.2 验收（不能标记通过）
- 真实 iPhone/Android **物理触屏**与浏览器设备模拟有所区别；本轮模拟了手机视口，实际拖动用桌面鼠标CDP事件。
- 尚未完成 Chrome、Safari、Firefox 三浏览器全量回归。
- 低性能设备帧率、屏幕阅读器、不同日期跨时区夏令时的长期回归尚缺。
- 窄屏320px 首屏无法完整放下整个钟面，需要下滚；这是正常页面纵向滚动而不是水平溢出。
- 当前 CSS 立体为轻量透视与SVG图层，不是原生3D几何；RC9.2 可视化验收应如实说明。
- 节气点击使用“交节后一分钟”保证落在新节气，所显示的是观察时间，不应误标为精确交节那一秒；交节精确时刻在详情单独显示。
- 古籍引文/七十二候异文与部分外部链接需单独审校。

## RC9.2 出版条件
提供一个可双击打开的完整离线 HTML，以及可访问的桌面/移动实际截图；做完以上 P0 再交用户视觉验收。随后 RC9.3 才拆分为网站可复用组件。
