# Xianxia UI 当前状态

## 已验证

- `atlas -> canvas 裁子图 -> 品红 key 掉 -> border-image 9-slice` 管线已跑通。
- `XButton`、`XCard`、`XPanel` 都使用同一个 `useAtlasSprite` composable 生成透明子图和 9-slice 样式。
- 组件示例已能显示多尺寸按钮、卡片、横幅面板、方形面板。
- 基础检查通过：
  - `npm run build`

## 关键结论

- 浏览器原生 `border-image` 不能直接从 atlas 子区域取图。
- 保持一张 atlas 没问题，但必须先把目标 sprite 裁成独立 image source，再做 9-slice。
- 抠图和 9-slice 可以结合；之前失败主要是组件边界混乱，以及部分 `theme.json` 坐标截错了母版。
- 9-slice 只适合中段可拉伸的容器素材。带大号中心装饰的边框可以缩放，但不适合无限拉伸，最好限制尺寸或把装饰拆成独立 overlay。

## 当前实现

- `src/composables/useAtlasSprite.ts`
  - 缓存裁出的 data URL，避免同一 sprite 反复 canvas 处理。
  - 使用验证 03 的品红 keying 逻辑，带简单溢色处理和 1px alpha 收缩。
  - 对 9-slice border 宽度按目标宽度等比缩放。
- `src/assets/themes/default/theme.json`
  - 修正了 `button.small`、`panel.square`、`panel.announcement` 的 sprite 坐标。
- `examples/App.vue`
  - 示例尺寸调整到当前素材能稳定展示的范围。

## 仍需注意

- `vue-tsc` 已从 `1.8.27` 升到 `3.3.6`，修复了 Node 25 / TypeScript 5.9 下正式 build 崩溃的问题。
- `npm install` 后仍报告 2 个依赖漏洞；`npm audit fix --force` 可能引入破坏性升级，暂未自动执行。
