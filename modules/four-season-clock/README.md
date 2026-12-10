# 天恩一滴 · 四时五季时钟 V0.1
独立研发候选，禁止自动合并、上线或接入当前 app。基线 main d9c6c728；现有小程序参考 checkpoint/v029-backup-candidate（5f8c565a）。
运行测试：node --test modules/four-season-clock/tests/clock.test.cjs
浏览器：直接打开 web/index.html（无需服务器、依赖或网络）。
小程序：未来整合者将整个模块复制到 miniprogram/modules/four-season-clock，按需注册 component，当前不修改 app.json。小程序开发者工具及真机尚未验证。
规则引擎与 UI 分开；年度采用北京时间民用日，日周期采用设备当地民用时间，均明确标注。数据 2026–2027 复用已有日历候选分支，缺相邻节气拒绝猜测。传统理论非医学测量。
当前不提供人体路径：未经审核的经络坐标不应被当作准确人体知识。后续采用独立、授权且经专家审查的双侧经络坐标数据。
