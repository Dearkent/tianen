# 四时五季钟 · 学习课程总目录（永久入口）

> **采用“一版一课、原文保留、可定位源码”制度。**
 > 版本：Learning Index v1.2 | 建立：2026-12-13 | 最后核对：2026-12-13
>
> 本目录是项目内学习归档的固定入口。每课具有编号、功能任务、原文路径、发布时源码 SHA、测试入口。以后新增课程追加，不覆盖已有课程编号或历史版本。内容有误时另记勘误，保留修订原因。

## 课程回溯表

| 课程 | 主题 | 关联版本/任务 | 历史课程原文 | 实际代码 |
|---|---|---|---|---|
| **FSC-L001** | 手机 UI、HTML/CSS/JS、文件格式与代码审查 | RC9.5 / 移动端分区 | [第1课原文（固定 commit）](https://github.com/Dearkent/tianen/blob/1af5e8ce5e0a5edeea7c099e9eaaea872f37ae5b/modules/four-season-clock/docs/rc95-mobile-ui-lesson-01.md) | [RC9.5 HTML](https://github.com/Dearkent/tianen/blob/1af5e8ce5e0a5edeea7c099e9eaaea872f37ae5b/modules/four-season-clock/web/rc95-mobile-learning-offline.html) |
| **FSC-L002** | 穴位 JSON、三维坐标、经络缺口与断点审查 | FSC-F02 / route audit | [第2课原文（固定 commit）](https://github.com/Dearkent/tianen/blob/236a4a21b5fedfe6686d99cc547e2bab334ca46d/modules/four-season-clock/docs/learning/LESSON-002-acupoint-json-route-audit.md) | [route-audit.js](https://github.com/Dearkent/tianen/blob/236a4a21b5fedfe6686d99cc547e2bab334ca46d/modules/four-season-clock/visual/route-audit.js) |

| **FSC-L003** | 三维人体网格、三角面贴附、法线审查与光点弧长 | FSC-F03 / surface audit | [第3课原文（固定 commit）](https://github.com/Dearkent/tianen/blob/72702a854f41f430824d7c0efbe77cd82922c5f4/modules/four-season-clock/docs/learning/LESSON-003-surface-projection-arclength.md) | [surface-path.js](https://github.com/Dearkent/tianen/blob/72702a854f41f430824d7c0efbe77cd82922c5f4/modules/four-season-clock/visual/surface-path.js) |
| **FSC-L004** | 预计算、三维渲染与弧长光点 | RC9.6 / 路径接入 | [第4课原文（固定 commit）](https://github.com/Dearkent/tianen/blob/da775055f65892676cd8427c6d3abd114880b940/modules/four-season-clock/docs/learning/LESSON-004-render-pipeline.md) | [RC9.6 离线三维版](https://github.com/Dearkent/tianen/blob/90f0cde6af13b6946206e6c3b95dc2f5f72f641c/modules/four-season-clock/web/rc96-mobile-surface-offline.html) |
| **FSC-L005** | 21穴标准位置、独立研究证据与安全资料 | RC9.7 / F06 | [第5课原文（固定 commit）](https://github.com/Dearkent/tianen/blob/7e76d9138857b496c4682cd8a437f2404e394b62/modules/four-season-clock/docs/learning/LESSON-005-pointcards-evidence.md) | [RC9.7 离线知识卡页面](https://github.com/Dearkent/tianen/blob/93f9d513d8da2016fc26a591b225892df7292bec/modules/four-season-clock/web/rc97-mobile-pointcards-offline.html) |
> 注意：第1课的 RC9.5 HTML 源码在其首次提交 `7d462638df2409c90be9b23fe75c9c4eb5694270` 中创建，以上链接指向创建第1课时的 `4bdfc957…` 快照，其内容相同；第2课的审查模块创建于 `e8b27ba9c45d899ea4a47f0fc9e4dd34f6b1815a`。

## 正在做什么

- **当前研发优先级**：功能正确性 → 经络/穴位三维完整度 → 时钟与人体功能合成 → 真机验收 → UI 美化。
- [功能路线图与验收门槛](../FUNCTIONAL_ROADMAP.md)
- [第1课（当前分支副本）](../rc95-mobile-ui-lesson-01.md)
- [第2课（当前分支副本）](LESSON-002-acupoint-json-route-audit.md)
- [第3课（当前分支副本）](LESSON-003-surface-projection-arclength.md)
- [第4课（当前分支副本）](LESSON-004-render-pipeline.md)
- [第5课（当前分支副本）](LESSON-005-pointcards-evidence.md)
- [脾经21穴标准定位资料](../../knowledge/sp-point-cards.json)
- [RC9.6 候选路径数据文件](../../research/rc96-validated-fragments.json)
- [真实人体几何审查报告](../../research/geometry-audit-20261213.json)
- [经络数据审查源码](../../visual/route-audit.js)
- [经络数据审查测试](../../tests/route-audit.test.cjs)

## 后续课程安排（未完成，不可提前标记已学习）

- FSC-L003：已归档——三角面局部投影、表面法线与弧长；**模型解剖左右侧与完整经络仍待校验**。
- FSC-L004：已归档——预计算、三维可视化、累计弧长与数据版本。
- FSC-L005：已归档——脾经21穴标准定位、研究证据与安全来源；其他经络尚待整理。
- FSC-L006：时钟与人体统一状态、多端联动；另保留皮肉筋骨分层专题。
- FSC-L007：手机真机测试、WebGL 性能与异常恢复。
- FSC-L008：时钟 + 人体经络合成验收，以及 UI/UX 最终打磨。

课程编号代表学习顺序，不强迫一个功能恰好对应一版；只有代码和教学内容都存在、来源已记录才能标记“已归档”。

## 每次交付必须补充的内容

```text
课程编号：
本次要解决的用户实际问题：
关联功能任务编号：
代码文件路径：
基线提交 SHA / 新提交 SHA：
新学的专业名词：
关键代码 1–2 段及中文解释：
测试方法及真实结果：
未解决问题和限制：
可回溯的课程固定版本链接：
```

## 归档注意事项

1. **Markdown (.md)** 是课程正文。人能直接阅读，GitHub 保留版本历史。
2. **JavaScript (.js/.mjs) / JSON (.json)** 是功能或数据，不让讲义代替运行源码。
3. **测试文件 (.test.cjs/.test.mjs)** 说明如何复现逻辑检查；测试未在 CI/Node 真正运行时要写明。
4. **Commit SHA** 是某次提交的唯一身份；仅用分支名可能会随着更新而变，不能保证历史不变。
5. 在后续资料中发现错误，创建“勘误/修订”，不悄悄把旧课覆盖并声称当时就正确。

## 勘误表

| 日期 | 课程 | 勘误内容 | 修订链接 |
|---|---|---|---|
| 2026-12-13 | FSC-L005 | 临床研究源绑定特定穴位并追加跨穴位错配测试；原课程不覆盖。 | [第5课勘误](ERRATA-005-study-point-scope.md) |
| 2026-12-13 | FSC-L001/L002/L003 | 课程 Markdown 代码围栏与行内代码标记误加转义字符，已修复并更新冻结版本链接；不影响功能源码和经络数据。 | [格式校正记录](https://github.com/Dearkent/tianen/blob/72702a854f41f430824d7c0efbe77cd82922c5f4/modules/four-season-clock/docs/learning/LESSON-003-surface-projection-arclength.md) |
