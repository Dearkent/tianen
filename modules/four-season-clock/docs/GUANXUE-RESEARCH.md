# 天恩一滴｜观穴开源参考调查与三维经络研发交接 V1.0
日期：2026-12-10。独立研发档案，不修改小程序主线、不导入上游代码、不部署。
## 上游固定基线
- https://github.com/aicuc/3d-acupoint-atlas
- commit 375692f800f6c32147ee02e67a78056493ea604e（2026-12-09）；package.json version 2.5.0。
- 在线参考：https://aicuc.github.io/3d-acupoint-atlas/ ，源码 homepage https://xuewei.hicuc.com/。
- 已读取固定提交 package.json、LICENSE、两份第三方许可、catalog.js、points.js、data/index.js、main.js、human-model.js、effects.js、atlas-scene.js 的关键段、lib/index.js、index.d.ts、tests/atlas.test.mjs。未运行上游或完成安全/医学审计。
## 可复用候选
| 路径 | 已核对内容 | 限制 |
|---|---|---|
| src/data/catalog.js | 14经脉、361穴标准名称索引 | 目录不等于完整坐标 |
| src/data/points.js | 152示意点（测试断言含经外奇穴） | 非临床定位 |
| src/data/index.js | SHICHEN_CYCLE, getCurrentShichenMeridian, channelMeta | 默认设备本地小时；数据入口实际间接引入 effects.js 与 Three.js，不能当纯逻辑包原样迁移 |
| src/scene/human-model.js | MakeHuman hm08 网格、createHuman、nearestSurface | nearestSurface 实为遍历最近顶点，不是连续三角面投影；注意性能与误差 |
| src/scene/atlas-scene.js | setShichenBranch、相机、贴体曲线、destroy | 对相邻已建模穴位按序分左右侧连接；距离/法线门限会跳过段落，非连续完整经脉 |
| src/scene/effects.js | 149组传统主治/症状区域关联的测试断言 | 不等于经脉循行，禁止直接带入诊疗、穴位按压/针灸建议 |
| src/lib/index.js / index.d.ts | mountAcupointAtlas、Custom Element、对外类型 | Web 端候选，微信原生不直接支持 DOM/Web Component |
## 许可与安全
MIT 代码及 Three.js r170 MIT：保留许可证及版权声明；人体底网格 CC0 1.0（仓库许可证指向 MakeHuman 固定来源）。逐项核查新增资产及第三方知识的可再分发权利；代码许可不代表引用文献或医疗内容自动获授权。先只读审查、固定 commit/hash、隔离运行 npm run check / npm test（尚未执行），检查外联、遥测、网络请求、HTML 注入、资源释放及供应链；不使用用户凭据或真实健康数据。无外部 npm 运行依赖不等于无内置依赖或无风险。
## 与现有模块衔接
研发分支 feature/four-season-clock，当前核查基线 a2ddb1e6f9f54bb3f52efda67acb11b638708845；目录 modules/four-season-clock/。core.js 已有四立、每季末18个民用日归土（当前采用日级近似）、十二时辰、五脏表里；visual/paths.js 仍为空且 pending；knowledge/network.js 已有经水关系，保留既有逻辑。宿主当前 Mac 小程序 V0.30.15 未归档到该 GitHub 基线，不可用旧源码覆盖。
## 下一阶段任务
1. 独立 Web 原型：经许可及代码审查后复用人体模型、青玉材质、镜头和基础渲染。只使用明确标注的文化示意数据；真实经络教学路径待专业审核。
2. 独立路径数据：channelId/side/segmentId/orderedPoints/direction/connection/sourceEdition/license/reviewStatus/modelVersion/geometryVersion。左右、分支及交接区分别定义；不能用相邻穴位插值补全未经验证的路径。模型表面示意与传统内行描述分层。
3. 年钟与日钟联动：年钟继续现有 core.js（四段末18日为土，八个连续区段、五种属性）；日钟用唯一规则引擎选择传统当令经脉，时间输入明确时区、UTC+8 年历与当地日钟不同层。支持实时、手动探索、返回现在；跨时辰自动刷新。
4. 光点沿审校通过的连续路径按弧长循环演示；未审核路径只显示文字/抽象网络，不绘制误导性人体线。光点速度为视觉参数，不代表实测气血流速、器官活动或其他经络停止。
5. Web 与小程序各自适配，优先验证网站 Three.js；小程序 Canvas/WebGL 独立分包原型，设备不支持则回退正背侧示意或文字，验证 iOS/Android、内存、触摸、返回、低动效。禁止未经授权 web-view、主包突破门禁或改动宿主导航。
6. 内容分层：古籍原文、标准术语、文化解释、现代科学与生活通识分别登记出处；建议不以时辰断病，不要求凌晨起床或因经络时段强制饮食/治疗。五行旺相休囚死与季末归土的具体来源和流派差别先审校。
## 验收
全日1440分钟、12次边界、午夜、时区变化、缺失节气、四季18日边界、双侧路径、断线/方向、动画回退、暂停/恢复/销毁、连点返回、真实设备截图与帧率；无未经审核医疗承诺。上游测试须实际运行记录；通过代码测试不代表医学准确或发布许可。
交付：独立分支源码、固定来源清单、许可、路径审校报告、Web 演示、小程序独立适配候选和合并指南。最终由天恩一滴主线负责人验收后融合，不自行合并或发布。
