# V0.39 商家独立数据库实验与验收记录
## 文件命名及职责
- server/identity/session-lab.cjs：账号会话与权限授权实验。
- server/platform-boundary.cjs：平台配置与商家逻辑路由。
- server/database/tenant-sqlite-lab.cjs：独立 SQLite 文件连接、数据库身份核验、受限库存操作。
- tests/session-lab.test.cjs：会话授权测试。
- tests/tenant-sqlite-lab.test.cjs：真实本地数据库文件隔离测试。
维护：平台研发组；小精灵独立审查尚未执行。依赖：Node.js v22.16.0 内置模块，node:sqlite 在该版本仍为实验功能。

## 真实测试证据
本地隔离环境重建 V0.38 源码并使用 git hash-object 核对：
session-lab.cjs da5763b0ba0b6492f96a8c5852d2826d03a48795
platform-boundary.cjs 86d5eaeebc7f1d9d61d8de35a851ea4a01adf2ba
session-lab.test.cjs b70abe7052c9d43931de3503e4adc369fa2c62c6
新增文件本地测试后提交，远端 Blob SHA 与本地一致：
tenant-sqlite-lab.cjs f3039207f4949236de7cca96b26d93943296cab7
tenant-sqlite-lab.test.cjs aaf18b31c4a4887be528d8bd88081f55869d55b8
命令：node --test tests/session-lab.test.cjs tests/tenant-sqlite-lab.test.cjs
实际结果：17 tests, 17 pass, 0 fail, 0 skipped；V0.38 单独执行 9/9 通过。
源码提交 453f661598263a3cbd20bf45b21fef7a85a19d62；测试提交 4dc19230ea911f9f65fe3b57d61bb6e04eafb39a。
测试使用临时目录中的真实 SQLite 文件及虚构库存，测试后清理；不包含正式商家数据。

## 风险与未完成
- SQLite 为本地隔离实验选型，不是正式云数据库决定；尚未实现独立数据库凭据、连接池、生产备份恢复和持久化身份服务。
- 文件目录须由可信服务端独占管理；检查与打开间存在文件系统竞态，不能抵御具备本地文件写权限的恶意进程。
- 路由再次授权不能保证分布式撤权与在途事务的原子性。正式方案需权限版本及事务边界复核。
- 当前只支持实验库存读取及设定数量，不是订单预占或正式库存账本。
- 尚未运行全仓测试、V0.37 原有七项测试的独立复验、真机验证或小精灵独立审核。
- 不合并 main、不迁移正式数据库、不打开真实支付。
## 后续
持久化身份、可信租户注册表、独立凭据及连接生命周期、单租户备份恢复、角色权限矩阵与真实双库集成测试。
