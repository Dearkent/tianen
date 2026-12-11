# RC6.3 · 真实人体网格验收说明

## 本轮交付

- 可视化入口：`web/rc63-real-human.html`（复用 `mist-lab.mjs`）
- 真实人体：`research/guanxue/src/scene/human-model.js`，来源与许可见 `research/guanxue/licenses/HUMAN-MODEL-LICENSE.txt`
- Three.js 本地供应：`research/guanxue/src/vendor/three.module.js` 和 `OrbitControls.js`
- 可见功能：人体鼠标旋转/缩放、三种材质、十二时辰按钮、候选穴位/光流开关
- 请勿把此真实表面人体模型称为499件器官模型：RC5 另有 BodyParts3D 499件解剖网格，RC6.3 这一入口尚未将两个坐标系配准。

## 本地运行说明

此版本使用 ES modules 和 fetch，因此不能保证直接双击 file:// 能运行。应当下载 GitHub 分支源码并在 `modules/four-season-clock` 目录启动本地 HTTP 服务：

```bash
python3 -m http.server 8765
```

浏览器访问 `http://localhost:8765/web/rc63-real-human.html`。

## 严格验收

1. 网页显示人体真实网格，不是椭圆测试图。
2. DevTools 网络面板确认三个来源文件成功加载：three.module.js、human-model.js、catalog-candidate.json。
3. 鼠标拖拽可旋转、滚轮可缩放；三种风格能切换。
4. 勾选研究模式后出现穴位候选标记。尚未审校坐标不可用于医学定位。
5. 打开手机窄屏，模型与控制区不遮挡。
6. 记录渲染帧率、WebGL 上下文失败回退、浏览器版本和实际截图。

## 未完成与边界

- 本轮未获取真实浏览器渲染截图，不能标为已通过视觉验收。
- 模型前后方向尚未独立核验，暂以 +Z/-Z/+X 坐标标示。
- 观穴体表候选与 BodyParts3D 器官未完成同坐标配准。
- 此版属于文化学习与研发展示，非诊疗工具。
- 不改主工程、不合并 main、不部署生产。
