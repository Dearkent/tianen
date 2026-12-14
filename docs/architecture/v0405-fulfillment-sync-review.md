# V0.40.5 商城订单状态与物流更正验收
## 本轮实现
- 旧订单详情、列表、后台查询合并履约状态；预订统计排除已进入履约的订单。
- 007 数据库迁移为历史已发货/已收货记录赋予版本号 1。
- 发货后、确认收货前，商家可更正快递公司与单号；版本冲突拒绝覆盖；更正与审计同一事务。
- 后台新增更正按钮，客户刷新订单后读取最新值。不是快递公司实时轨迹，也没有推送。
- 完整 HTTP 回归测试已加入状态一致、权限及版本冲突断言；尚未实跑完整测试。
## 独立真实测试
Node.js v22.16.0；SQLite 内存数据库，模拟身份授权和最小订单基础表；源文件按 Git Blob SHA 复现：
- server/fulfillment-lab.cjs cd15a3dff2dfa1d0d2385b9fbcf283df9fe8d9cf
- database/migrations/006-fulfillment-lab.sql fe1f321a03a6597d47ed462c89d30b2efc64c4c1
- database/migrations/007-fulfillment-revision.sql 4a48fa5fa8dc1897292886cde6c2270af39e9fca
- tests/fulfillment-isolated.test.cjs 21d4a229f279fbf9260888604f9cde4ae1b8521b
实测命令 node --test tests/fulfillment-isolated.test.cjs：7 pass / 0 fail / 0 skipped。
测试源码已提交 501c511b289502ebc78cdecac533f7063470cdff，远端 Blob SHA 与本地一致。
覆盖旧版本迁移、同订单运单更正、旧版本冲突、用户越权、收货前后状态及结算唯一性、审计故障回滚、禁用功能。
## 未完成与约束
隔离环境不能解析 github.com，无法克隆整仓；本轮新增 GitHub Actions 候选分支回归工作流，但首次查询未见运行记录，不能宣称 CI 通过。
单商家内存实验仍不具备生产多租户联调、微信真实认证、持久化测试订单、远程 HTTPS、自动物流事件及支付对账。模拟结算金额仅为订单商品总额，不等于实际应付款或资金划转。
尚未验证微信开发者工具、手机真机、后台浏览器及完整 HTTP 测试；小精灵独立审查待执行。禁止合并 main 或生产部署。
