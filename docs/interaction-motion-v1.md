# 天恩一滴 交互动效研发 V1
基线 9bc15a5；V0.13 GitHub 固定提交恢复111个原文件 SHA-256 一致、132/132。
## 学习资源（不直接复制第三方源码）
- https://github.com/watery-desert/water_drop_nav_bar Flutter 水滴导航，参考选中状态与移动。
- https://github.com/arknow91/liquid-taffy SVG模糊/阈值融合与弹性手势；检索摘要可见，完整仓库本轮未能打开。
- https://github.com/wearepixelflow/liquid-gooey-cursor Web液体光标和磁吸。
- https://github.com/MengTo/Skills/tree/main/agent-skills/web-design/reveal-hover-effect 光照跟随、软边缘揭示、退出清理。
- https://github.com/Adasha/proximity-effect 距离感应、触摸、减少动效；完整仓库本轮未能打开。
- https://github.com/wechat-miniprogram/skyline-skills 微信官方技能库，MIT；worklet与route是后续原生实现方向。
- https://github.com/wechat-miniprogram/awesome-skyline 微信示例目录。
截至2026-12-08：只引用原理及链接；无第三方代码或资源复制、无新npm依赖；未核实的许可不得用于复制/分发，后续引入前固定commit、许可证、审计及包体积。
## 本轮原创实验
三层半透明青玉水滴，选中位置以20%宽单元的translateX表示，240/320/420ms不同过渡，模拟追随与融合；没有真正的SVG metaball滤镜、没有流体物理引擎。正式tabBar不动；实验按钮只改实验状态。
光效：触摸起始读取卡片视口坐标，单指跟随，最大20次/秒数据桥更新，限制在卡片范围；松手、取消、隐藏、卸载和减少动效关闭；延迟测量用代次检查。没有持续定时器或全页监听。实验室沿用全局减少动效默认开启。减少动效时无过渡、无光效，功能可用。
## 研发路线
P0 真机iOS/Android、微信编译、320宽与150%字、连续快速点击、滑动取消、页面隐藏、触摸与滚动冲突、帧时间/CPU/耗电实测；性能目标60fps，不承诺已达到。
P1 Skyline worklet UI线程手势、真正液体融合（Canvas或支持的渲染路径，需能力验证）、共享元素转场、卡片水波、节气圆盘跟随、光效跟随插画；不直接迁移DOM、Flutter或SVG滤镜。采用局部、有限时长、可关闭动效，不影响操作反馈、隐私或订单等业务。
本轮保留字体、主题、商城、健康、正式导航；真实支付/推送/数据同步/生产仍关闭。