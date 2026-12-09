# 天恩一滴协作规则

- 唯一协作仓库 Dearkent/tianen。main 为审查后基线；每个任务使用独立分支，PR 提交验证证据，不自动合并或部署。
- 先读 docs/requirements-v1.2.md、docs/ui-design-system-v1.md、docs/architecture-v0.3.md 及 .agents/skills 下项目规范。
- 默认宋式手绘雅韵：浓墨标题、灵秀题签、淡彩手绘、留白、少量朱砂；原主题保留，视觉与业务分离。
- 推送覆盖五运六气、四季、十二月、二十四节气、七十二候、传统节日；审核后发布；传统理论与现代医学区分。
- 真实支付、真实微信通知和健康数据采集默认关闭；不得上传密钥、真实用户数据、未授权字体或第三方素材。
- 先生成试验图：`node tools/render-ink-art.cjs miniprogram/assets/song`，再运行 `node --test tests/*.test.cjs`。图像可重生成，初次同步不含 PNG 文件。
- 源码测试通过不等于微信编译、真机、用户审美或生产验收；不得虚报。

## 商城研发避坑门禁
开发前读 docs/release-gates-v1.json、docs/v0.7-safety-review.md；开发后逐项提供正反向测试证据。前10项适用项未通过不得上线；所有发布门禁均须审查。支付、退款、对账、支付关单证明及平台资质未完成时禁止真实支付和发布。不能用库存对账代替资金对账，不能把本地服务测试当HTTP/真机验收。运行 node tools/check-release.cjs --release，原型必须拒绝发布。

## 核心文化
先读 docs/core-philosophy-v1.md。生命本能为文化核心，四时为时序，药食同源为食养知识；传统作者观点、现代证据、专业审核分离。禁止疾病自愈承诺、停药、诊断及未经审查的食疗/商品疗效。

## 数据自主权
先读 docs/user-data-sovereignty-v1.md。用户数据可携带、可撤权、可删除；本机原型未加密仅测试。真实健康数据默认不采集、不进商城、广告、AI训练或链上。设备及同步单独授权，真实身份、加密、删除与备份恢复需独立验收。

## 强制质量门禁
每次开发先读 docs/quality-gates-v1.md 和 docs/release-gates-v1.json；执行 npm run verify:lab，报告冒烟、全量及发布阻断。实际H5/微信、支付平台沙箱另行验收；不以mock代替真实联调。
