# 四时五季钟｜五十营研究引擎 RC9.0

本目录为独立研究模块，从原有 feature/four-season-clock 分支衍生；不改动四时五季钟、商城、人体3D、经络路径和既有测试。

## 文件
- fifty-ying.mjs：无DOM纯计算模块。
- fifty-ying.test.mjs：内置node:test验证：node --test modules/four-season-clock/research/wushiying/fifty-ying.test.mjs

## 明确区分四层
1. 【文献记录】《灵枢·五十营》有每息6寸、270息周身16丈2尺、一昼夜50营；“交通者，并行一数也”。
2. 【文献长度】《灵枢·脉度》记12经左右双侧合138尺，跷脉15尺，任督合9尺；合162尺。
3. 【数学插值】将昼夜24小时人为分成50周，得到每周28分48秒、平均0.9375寸/秒；相位可调，但没有验证过的现代绝对起点。
4. 【空间定位】穴位几何、内行支脉和生理实测不齐时，必须为 expectedPoint:null / expectedChannel:null。不得自动将古籍合并总量映射到真实穴位。

## 研究阻断条件（P0）
- 不得将28脉当成一条无分支的现代解剖管道。
- 不得将传统时辰主经的120分钟均速模型与五十营的28分48秒模型混同。
- 不得把每息6寸等同现代血液速度。
- 未取得经审校的三维路径+独立重复实测前，不得宣称“当前X时X分气在某穴”。
- “针刺某些部位可能产生特异性生理效应”不自动证明固定速度气行。
- 已有原型的SP1—SP21累计弧长比例尚属候选几何，不是WHO已核定的逐穴累计距离。

## 下一阶段可执行事项
- 复用 modules/four-season-clock/knowledge/routes.js 的分支和文献标识。
- 复用 research/guanxue 中已有穴位标准编号、坐标候选；逐条验证每段方向与左右侧。
- 引入路线审校字段 geometryReview / primaryOrBranch / sourceTextSpan / pointArcDistance。
- 独立设计时间盲测研究表（观察指标、对照穴、事先锁定的时刻预测、统计方案和负结果）以证实或证伪时间-穴位假说。

## 出处
- 《灵枢·五十营》 https://www.shidianguji.com/book/SDZJ0097/chapter/1k2krlp6c1gyi
- 《灵枢·脉度》 https://www.shidianguji.com/book/SBCK073/chapter/SBCK073_23
- 《灵枢·营气》 https://zh.wikisource.org/zh-hans/靈樞經_(四庫全書本)/卷04
