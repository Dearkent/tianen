# V0.37 平台配置与商家数据库路由（研发实验）
## 文件说明
- server/platform-boundary.cjs：品牌公开配置白名单验证、可信授权查询与独立商家逻辑路由。
- tests/platform-boundary.test.cjs：7 个单元测试。
- config/platform.example.json：示例配置，不可直接用于运行。
依赖：Node.js 22 实测；仅 Node 内置模块。
维护：平台研发组；小精灵独立审查待执行。

## 实测证据
源码提交 a2e152fc2f356181b3c1c1a61ecba5d3e084e2bc；测试提交 ea679b6e1c3b88ea93856ea03013ae1ce68fa7bf。
从 GitHub 读取三个文件并在隔离环境重建，git hash-object 与远端 Blob SHA 一致：
- server/platform-boundary.cjs: 86d5eaeebc7f1d9d61d8de35a851ea4a01adf2ba
- tests/platform-boundary.test.cjs: a55d6c7c997f9fe46458300fe450c4d79c790a58
- config/platform.example.json: 2c26b50094b3b5e2f121b82c25561f5f43a6cb06
Node v22.16.0；node --test tests/platform-boundary.test.cjs；7 tests, 7 pass, 0 fail, 0 skipped。仅上述三个文件的隔离测试；未跑全仓测试。

## 关键安全边界及后续
- approved-lab 仅为配置状态标记，不是签名或真实审批证明；必须从可信配置仓加载。
- readGrant 是待接入的可信身份服务契约，当前测试使用模拟授权；权限参数必须由服务端业务操作决定，而非客户端任意指定。实际会话必须采用安全随机令牌与有效期校验。
- 独立别名不能证明独立物理数据库或凭据；需实际创建两个独立测试数据库并核验连接权限、备份、恢复和连接失败无回退。
- 授权每次解析重读，不等于已撤销所有在途请求；写操作需考虑事务内复核和撤权竞态。
- 连接池按可信路由选择，别名不得返回客户端；数据库查询参数化，健康库独立。
- 当前公开配置只加载平台 ID、名称、主题与关闭的支付/迁移标志；Logo、客服、协议版本、审计审批仍待接入。
- 尚未核对未同步本地 V0.34+ 工作树；禁止直接覆盖、合并 main、启用真实支付或生产迁移。
