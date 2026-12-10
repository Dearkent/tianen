# V0.4 观穴开源调研与候选数据桥
用户指定 https://github.com/aicuc/3d-acupoint-atlas ，固定版本 2.5.0，commit 375692f800f6c32147ee02e67a78056493ea604e，JSON blob 8173676fb4ce1255353b473ae10d801c89bb9c37。
已检查 README、package.json、许可证、catalog.js、points.js、index.js、index.d.ts、build-data.mjs、atlas-scene.js、human-model.js、effects.js、tests/atlas.test.mjs 和实际导出 JSON。
实际 14 经目录、361 正经穴 + 2 经外奇穴，152 个建模条目=150 正经穴 + 2 经外奇穴，211 正经穴尚无坐标。152 取穴条目、149 关联、6 配穴组合为上游数据统计；本模块不引入症状反查、治疗操作、取穴口诀或定位操作文本。
- MIT：保留上游完整 LICENSE。人体网格据上游说明源于 MakeHuman hm08 CC0，Three.js MIT；保留第三方许可说明备查，当前没有复制网格、渲染器或 Three.js。
- catalog-candidate.json 仅为冻结的候选数据子集，保留编号、名称、经脉、区域、单双侧、标签及模型坐标；上游坐标是原人体网格空间，不是归一化坐标，不能直接塞进 V0.2 路径数据，也不代表审核后的穴位。不得部署到生产端或作为临床定位。adapter.cjs 默认不提供坐标，只允许显式 isolated-research 取出候选点；此标记是研发接口约定，不是访问控制。公开仓库中的文件本身可读取。
- 上游 atlas-scene.js 按穴位序号及左右侧分组，距离与法线过滤后将中间点投影到网格，再以 CatmullRomCurve3 / TubeGeometry 绘制。这是近似同经连线，不是十二经完整循行，更不是经别、络脉、内脏连接或血管。任督不属于十二时辰轮转，不把 14 经变为 14 时辰。
- mountAcupointAtlas() 公开 API 支持 setView、setBodyMaterial、setSide、setShichenBranch、setFilter、destroy 等。后续在隔离 H5 中固定 commit，按需复用人体和渲染；setShichenBranch 默认会过滤经脉和切换视角，接入时禁用默认过滤以保留十二经连续网络，自建当前时辰高亮层。需实际验证 API 和性能。
- 微信端不假设 DOM/Web Component 可直接运行；独立 Canvas/小程序 WebGL 适配与 H5 分开。先验证原始模型网格、坐标系、左右侧、体表投影、渲染资源释放及低端机性能，再由专业人员复核数据出处与路径。上游测试代码存在但本轮未运行其完整测试及三维预览。
- 下一阶段：从该固定版本建立离线 H5 三维试验台，保留许可证，移除非本项目范围的针灸、艾灸和症状反查；建立候选、审校、批准三态和逐段来源，支持当前时辰与全经网络、经水、五输节点联动。上游数据仅为参考，不可替代传统原典或现代医学证据。
