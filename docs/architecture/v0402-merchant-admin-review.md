# V0.40.2 商家后台导航原型及权限复验
## 后端复验
从 GitHub 读取源码，在隔离目录重建，git hash-object 三个文件与远端一致：
- server/identity/session-lab.cjs: da5763b0ba0b6492f96a8c5852d2826d03a48795
- server/identity/merchant-admin-lab.cjs: 393519ebf84ac22882bd92f3b3a83c79ecc3a8c7
- tests/merchant-admin-lab.test.cjs: e897fda391937386a29a1faa22c8d7d97cb9f191
Node.js v22.16.0，node --test tests/merchant-admin-lab.test.cjs；10 pass / 0 fail / 0 skipped，106.009115ms。仅这三个文件的隔离测试，不代表全仓通过。
## 前端
本轮对话附件 merchant-admin-v0402.html 为独立离线原型（尚未上传 HTML 本体至仓库）。Chromium + Playwright 加载 HTML 内容，验证导航、员工角色调整、审计记录、示例商家隔离、客服菜单限制、390px 无横向溢出及无 JS 异常。环境禁止 file:// 导航，因此通过 set_content 执行；未测试真实部署。
## 风险与后续
角色权限细粒度 inventory_read/inventory_write 尚未与 V0.39 通用 read/write 路由完全对齐；需要服务端固定映射及联合测试。员工记录及审计仍为内存状态，需持久化、事务一致性及审计防篡改。前端角色选择仅为演示，不可充当身份凭据，示例数据刷新后恢复。店铺设置等入口未接入业务；小精灵真实独立审核未执行。禁止开启真实支付、生产迁移或合并 main。
下一阶段 V0.40.3：商品及图片素材管理，1MB 图片限制、压缩与排序、商家归属验证。
