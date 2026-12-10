# 天恩一滴 Git 版本树与回溯规范

真实版本记录以 version-tree.json 的完整 commit SHA 为准。V0.1–V0.3 是 2026-12-08 从小辉辉历史源码补录的实际快照，不伪造原始提交时间；V0.4 保留原始 GitHub 提交。历史补录通过双父提交与 V0.4 集成线衔接，不重写旧提交。

| 版本 | 检查点 | Commit | 当时本地测试 |
|---|---|---|---|
| V0.1 | checkpoint/v0.1 | `666f7fbda586a40ce7793e0a26e09dcd392b2a18` | 13/13 |
| V0.2 | checkpoint/v0.2 | `9c660752e76887bf078b1c5f3a00d50b6c3ffeea` | 25/25 |
| V0.3 | checkpoint/v0.3 | `183fea39bb36060bd38d7e37cd75cd4a13cc25a5` | 29/29 |
| V0.4 | checkpoint/v0.4-candidate | `ea8c173e9ed3136fbc2f8d6ddbe9c76c2db99c1f` | 34/34 |

## 研发与回溯
- main 只保留审查后基线；当前尚未合并 PR #1。
- 从当前集成线的明确 SHA 创建 feature/<task>、fix/<task>、design/<task>、research/<task>，小步提交，PR 审查后集成。
- 每个里程碑新增 checkpoint 分支及 JSON 记录：父提交、完整 SHA、tree SHA、变更、测试证据、未验收项。检查点禁止移动或删除；此为流程约定，尚未配置 GitHub 强制保护。真正的 Git tag 待工具支持后添加，不把分支称为 tag。
- 回溯查看：`git switch --detach <完整SHA>`；恢复试验：`git switch -c fix/restore-v03 <V0.3 SHA>`。不要 reset --hard 或 force push 共享分支。正式回退通过独立分支、revert/选择性恢复、测试和 PR。
- UI 资源、业务、知识、数据库迁移分别记录。数据库回退另行做备份及兼容性验证，不能仅靠 Git。
- V0.4 生成 PNG 需运行 `node tools/render-ink-art.cjs miniprogram/assets/song`，之后 `node --test tests/*.test.cjs`。历史版本直接运行 Node 测试。
- 真实支付、真实推送、生产部署关闭；公开仓库禁止存储敏感信息。
