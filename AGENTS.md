# 天恩一滴协作规则

- 唯一协作仓库 Dearkent/tianen。main 为审查后基线；每个任务使用独立分支，PR 提交验证证据，不自动合并或部署。
- 先读 docs/requirements-v1.2.md、docs/ui-design-system-v1.md、docs/architecture-v0.3.md 及 .agents/skills 下项目规范。
- 默认宋式手绘雅韵：浓墨标题、灵秀题签、淡彩手绘、留白、少量朱砂；原主题保留，视觉与业务分离。
- 推送覆盖五运六气、四季、十二月、二十四节气、七十二候、传统节日；审核后发布；传统理论与现代医学区分。
- 真实支付、真实微信通知和健康数据采集默认关闭；不得上传密钥、真实用户数据、未授权字体或第三方素材。
- 先生成试验图：`node tools/render-ink-art.cjs miniprogram/assets/song`，再运行 `node --test tests/*.test.cjs`。图像可重生成，初次同步不含 PNG 文件。
- 源码测试通过不等于微信编译、真机、用户审美或生产验收；不得虚报。
