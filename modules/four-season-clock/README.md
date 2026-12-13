# 天恩一滴 · 四时五季钟（功能研发与可回溯学习）

> 2026-12-13 研发记录：**优先补齐功能及源数据，之后合成三维人体经络与时钟，最后统一美化 UI。**
> 本仓库分支为隔离研究；不得自行合并主分支或部署生产。

## 先从哪里开始？

1. **[功能路线图和逐项验收门槛](docs/FUNCTIONAL_ROADMAP.md)**：明确当前完成、缺失及何时进入界面合成。
2. **[永久学习目录](docs/learning/INDEX.md)**：每一课可回溯至固定 Git commit，旧版本不覆盖。
3. **[机器可读课程目录](docs/learning/catalog.json)**：供将来小程序课程查询、版本导航。
4. **[RC9.7 手机三维人体与穴位知识卡](web/rc97-mobile-pointcards-offline.html)**：脾经21穴标准位置查询与出处、有限临床研究和风险提示。
   - [RC9.6 三维路径基线](web/rc96-mobile-surface-offline.html)：保留可回退版本。
   - [RC9.5 旧版基线](web/rc95-mobile-learning-offline.html)：用于回退对比。
5. **[经络覆盖率审查模块](visual/route-audit.js)**：能核对 12 经穴位、缺失坐标、可候选相邻连线及断点。
6. **[第2课：穴位 JSON 与经络断点](docs/learning/LESSON-002-acupoint-json-route-audit.md)**：学到哪里，归档到哪里。
7. **[第3课：三维网格、法线与光点弧长](docs/learning/LESSON-003-surface-projection-arclength.md)**：本轮真实人体模型路径校验。
8. **[人体几何审查报告](research/geometry-audit-20261213.json)**：102条双侧局部候选片段通过几何筛查、12条拒绝。
9. **[三维路径算法源码](visual/surface-path.js)** / **[算法回归测试](tests/surface-path.test.cjs)**。
10. **[第4课：预计算、路径弧长与源码审查](docs/learning/LESSON-004-render-pipeline.md)**：学到的算法如何真正接入界面。
11. **[RC9.6 几何数据](research/rc96-validated-fragments.json)** / **[集成回归测试](tests/rc96-surface-integration.test.cjs)**。
12. **[第5课：穴位知识证据如何归档](docs/learning/LESSON-005-pointcards-evidence.md)**。
13. **[脾经21穴知识库](knowledge/sp-point-cards.json)** / **[查询核心](knowledge/point-card-core.js)**。
14. **[知识卡测试](tests/point-card.test.cjs)** / **[三维集成检查](tests/rc97-pointcard-integration.test.cjs)**。

## 当前研发真实数据

来自现有 `research/guanxue/catalog-candidate.json` 的审查：
- 十二经穴位编号共 309，候选三维坐标已有 128（41.4%），尚缺 181；
- 两端有候选坐标的相邻编号对 57，至少一端缺坐标的相邻对 240；
- **这不是人体路线几何验收**，不得将相邻编号对直接判为真实连续经络；
- 完成准确的三维经络路线、逐穴知识卡和深浅分层前，不应宣称已实现精确到当前穴位的气行定位。

前一轮 F02 完成35项数据逻辑断言，本轮 F03 在代码执行环境完成11项几何基础断言，并使用真实人体网格审核114条双侧候选片段（102条候选、12条拒绝）。RC9.6 进一步将102条局部候选片段接入真实三维 HTML 并完成静态解析/快照对照。对应 Node 测试已写入仓库，尚未取得完整 CI/真实手机验收证据。

## 本次研发测试

```bash
node --test modules/four-season-clock/tests/route-audit.test.cjs
node --test modules/four-season-clock/tests/lesson-archive.test.cjs
node --test modules/four-season-clock/tests/clock.test.cjs
node --test modules/four-season-clock/tests/surface-path.test.cjs
node --test modules/four-season-clock/tests/rc96-surface-integration.test.cjs
node --test modules/four-season-clock/tests/point-card.test.cjs
node --test modules/four-season-clock/tests/rc97-pointcard-integration.test.cjs
```

以上为本地可复现的测试命令，**不代表已经在 GitHub CI 执行成功**。

## 模型与医学边界

- 十二时辰对应的主经：传统文化模型；
- 《灵枢·五十营》每日810丈：理论总量；
- 经络光点：路径教学动画，不是实测气血位置；
- 《灵枢·经水》历史刺深：不同于经脉实体埋藏深度；
- 现有候选穴位三维坐标：仍需核对真实模型、古籍文字、标准点位与左右侧。
