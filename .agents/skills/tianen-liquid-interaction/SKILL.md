---
name: tianen-liquid-interaction
description: Design and implement restrained water-drop navigation, touch-following light and fluid motion for Tianen Yidi WeChat mini program, with accessible static fallback.
---
# 天恩一滴液态交互动效
Read docs/interaction-motion-v1.md and existing theme/motion skills. Treat open-source examples as reference only until pinned license and code review.
- Brand: celadon water, soft reflected light, restrained movement. Preserve existing typography and five functional tabs.
- Prefer transform/opacity and finite transitions. Prototype: lead 240ms, body 320ms, tail 420ms. No timers when idle. Never block navigation for decorative effects.
- Touch light: measure local bounding rect, clamp coordinates, reject multi-touch, throttle prototype bridge to 20Hz; cancel on end/cancel/hide/unload, ignore stale callbacks. For smooth production tracking evaluate Skyline worklet.
- Reduced motion defaults on; static selection and text remain, no trailing motion or touch glow. Keep large targets and safe areas.
- Use isolated lab first; do not change app-wide renderer or production tabBar without actual device tests. Browser SVG goo filters and Flutter code are not direct WXSS equivalents.
- Test invalid index, repeated taps, interrupted gestures, stale async measurement, reduced motion, coordinate conversion, responsive layouts, iOS/Android. Distinguish tested state logic from real rendering/performance.
- No real health data, network calls, telemetry, device access or financial actions in decorative components.
