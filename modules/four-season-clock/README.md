# 天恩一滴 · 四时五季钟（功能研发与可回溯学习）

> 2026-12-13 研发记录：**优先补齐功能及源数据，之后合成三维人体经络与时钟，最后统一美化 UI。**
> 本仓库分支为隔离研究；不得自行合并主分支或部署生产。

## 先从哪里开始？

1. **[功能路线图和逐项验收门槛](docs/FUNCTIONAL_ROADMAP.md)**：明确当前完成、缺失及何时进入界面合成。
2. **[永久学习目录](docs/learning/INDEX.md)**：每一课可回溯至固定 Git commit，旧版本不覆盖。
3. **[机器可读课程目录](docs/learning/catalog.json)**：供将来小程序课程查询、版本导航。
4. **[RC9.5 手机三维预览](web/rc95-mobile-learning-offline.html)**：旧版真实人体网格+移动端分区；浏览器真实验收仍待做。
5. **[经络覆盖率审查模块](visual/route-audit.js)**：能核对 12 经穴位、缺失坐标、可候选相邻连线及断点。
6. **[第2课：穴位 JSON 与经络断点](docs/learning/LESSON-002-acupoint-json-route-audit.md)**：学到哪里，归档到哪里。

## 当前研发真实数据

来自现有 \`research/guanxue/catalog-candidate.json\` 的审查：
- 十二经穴位编号共 309，候选三维坐标已有 128（41.4%），尚缺 181；
- 两端有候选坐标的相邻编号对 57，至少一端缺坐标的相邻对 240；
- **这不是人体路线几何验收**，不得将相邻编号对直接判为真实连续经络；
- 完成准确的三维经络路线、逐穴知识卡和深浅分层前，不应宣称已实现精确到当前穴位的气行定位。

本轮已在代码执行环境使用项目真实数据验证 35 项逻辑断言；对应 Node 测试文件已写入仓库，尚未取得完整 CI/真实手机验收证据。

## 本次研发测试

\`\`\`bash
node --test modules/four-season-clock/tests/route-audit.test.cjs
node --test modules/four-season-clock/tests/lesson-archive.test.cjs
node --test modules/four-season-clock/tests/clock.test.cjs
\`\`\`

以上为本地可复现的测试命令，**不代表已经在 GitHub CI 执行成功**。

## 模型与医学边界

- 十二时辰对应的主经：传统文化模型；
- 《灵枢·五十营》每日810丈：理论总量；
- 经络光点：路径教学动画，不是实测气血位置；
- 《灵枢·经水》历史刺深：不同于经脉实体埋藏深度；
- 现有候选穴位三维坐标：仍需核对真实模型、古籍文字、标准点位与左右侧。
