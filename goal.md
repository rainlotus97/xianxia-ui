# Xianxia UI 下一阶段目标

## 背景

当前已经证明 `atlas -> canvas 裁子图 -> 品红 key 掉 -> border-image 9-slice` 的技术管线可行。按钮、卡片、面板都能显示并缩放，但现在还只是“能跑通”，离真正可复用的游戏 UI 组件还有明显差距。

用户反馈集中在三点：

- 按钮整体效果不错，但文字视觉位置偏高，需要做组件级对齐修正。
- 卡片组件中文字位置不自然，像是简单盖在图片上，没有和边框、山水留白区域形成稳定布局。
- 面板组件中文字也没有落在合适的内容区，尤其横幅面板的标题和副标题需要重新定义版心。
- 还需要同风格 UI 图标，并且这些图标也要进入 atlas / 切图 / token 配置流程。

## 阶段目标

把 `xianxia-ui` 从“验证 9-slice 能力”推进到“可复用的仙侠游戏 UI 组件与素材体系”。

本阶段的真实消费方是外部项目：

- 仓库：`git@github.com:rainlotus97/woyuxiuxian.git`
- 本地目标目录：`/Users/serein/projects/woyuxiuxian`
- 目标分支：`feat/fresh-repo-snapshot`

后续实现组件前，必须先拉取并切到该分支，阅读它的页面结构、现有样式、资源命名和实际业务场景。`xianxia-ui` 的组件 API、图标命名、尺寸和主题 token 应服务于该项目，而不是只服务当前 demo 页。

本阶段不追求大而全，先完成一套稳定基础件：

- `XButton`
- `XCard`
- `XPanel`
- `XIcon`
- 对应的 atlas 切图配置和示例页

同时需要把 `xianxia-ui` 本身整理成可交付仓库，后续提交到 `rainlotus97` 用户下的新 GitHub 仓库。仓库名待定，但目标是让 `woyuxiuxian` 可以直接通过 Git/npm 依赖消费，而不是复制粘贴组件代码。

## 设计原则

### 1. 组件不是图片拉伸

图片只负责边框、材质、底纹和装饰。文字、图标、数值、状态必须由组件定义明确的内容区。

每个 9-slice token 都要同时定义：

- `sprite`: 在 atlas 里的裁切范围。
- `slice`: 9-slice 边界。
- `contentInset`: 内容安全区，决定文字和插槽放在哪里。
- `defaultSize`: 推荐默认尺寸。
- `minSize`: 不允许再缩小的尺寸。
- `fit`: 说明该素材适合横向拉伸、纵向拉伸、等比缩放，还是固定比例。

### 2. 文本要进入版心

按钮文字应视觉居中，而不是数学居中。当前按钮字体有书法字形上沿较重的问题，需要允许 token 或组件提供 `textOffsetY`。

卡片和面板不能只给统一 padding。不同素材的可读区域不同，应由 token 提供内容区：

- 卡片：标题贴近左上角内框，但不能压到装饰云纹；正文向下留出呼吸感。
- 横幅面板：标题和副标题应落在中心留白区域，避开顶部宝石和底部挂饰。
- 方形面板：大数字/主内容居中，但要避开顶部宝石和底部装饰。

### 3. 素材要分清类型

不是所有图都适合 9-slice。

- 容器类：按钮、卡片、面板、弹窗、输入框，使用 9-slice。
- 图标类：资源、功法、背包、任务、商城、修炼、秘境等，使用 fixed-aspect。
- 装饰类：鹤、玉佩、云纹、角花、挂饰，使用 fixed-aspect 或 overlay。
- 大中心装饰：不要放进可无限拉伸的 9-slice 中，必要时拆成边框层 + 装饰层。

## 图标目标

需要生成一批和当前 atlas 同风格、且符合 `woyuxiuxian` 题材的 UI 图标。图标不应只覆盖通用导航，还要覆盖修仙游戏里的物品、养成、战斗和资源概念。

建议先做 20 个基础图标：

- 修炼
- 洞府
- 秘境
- 背包
- 任务
- 商城
- 材料
- 灵石
- 功法
- 法宝
- 角色
- 设置
- 丹药
- 装备
- 炼丹
- 炼器
- 灵根
- 境界
- 宗门
- 坊市

图标风格要求：

- 仙侠、玉石、浅金、淡青绿、云纹装饰。
- 透明或纯品红背景，方便进入现有 keying 流程。
- 图标主体清晰，不能像插画一样细碎。
- 每个图标在小尺寸下仍可识别，目标显示尺寸约 `48px`、`64px`、`96px`。
- 图标不带文字，文字由组件层提供。

图标生产流程：

1. 先从 `woyuxiuxian` 项目中整理实际需要的图标语义，避免只凭想象生成。
2. 用生图能力生成同风格图标 atlas，优先一张图内生成多枚图标，保证颜色、材质、描边一致。
3. 背景使用纯品红 `#ff00ff` 或透明背景；如果生图不稳定支持透明，则走品红 keying。
4. 用现有切图流程把每个图标写入 `theme.json`。
5. 在 `XIcon` 和示例页中验证 `48px`、`64px`、`96px` 下可识别。

图标进入组件库后的 token 示例：

```json
{
  "icon.cultivation": {
    "type": "fixed-aspect",
    "sprite": { "x": 0, "y": 0, "width": 128, "height": 128 },
    "defaultSize": "4rem",
    "category": "icon"
  }
}
```

## 组件目标

### XButton

目标：

- 横向按钮在不同宽度下边角不变形。
- 文字视觉居中。
- 支持 `disabled`、`active`、`selected`。
- 支持左图标和右图标。

需要补充：

- `contentInset`
- `textOffsetY`
- `gap`
- 图标 slot 或 `icon` prop

验收：

- `12rem`、`16rem`、`20rem` 三种宽度都自然。
- 中文 2 字、4 字、6 字都不顶边、不偏高。
- 禁用态可读但明显弱化。

### XCard

目标：

- 卡片内容和山水留白区域结合，不再像文字浮在图片上。
- 标题、正文、可选图标/角标有固定层级。

需要补充：

- `contentInset`
- `titleOffset`
- `bodyOffset`
- 可选 `header`、`content`、`footer` 插槽。

验收：

- 标题不压云纹和边框。
- 正文落在留白区，行距稳定。
- 两张卡片并排时视觉高度一致。

### XPanel

目标：

- 横幅面板和方形面板分别有自己的版心。
- 大数字、标题、副标题能够自然居中。

需要补充：

- token 级 `contentInset`
- `variant`: `banner` / `square`
- 面板内容对齐方式：`center` / `start` / `between`

验收：

- 横幅标题不压顶部宝石。
- 副标题不贴底部装饰。
- 方形面板的大数字居中且不会碰到边框。

### XIcon

目标：

- 渲染 fixed-aspect 类型 atlas sprite。
- 支持统一尺寸、透明背景、无文字。
- 可放进按钮、卡片、面板。

验收：

- `48px`、`64px`、`96px` 三种尺寸清晰。
- 不出现品红边、黑边、白边。
- 和现有按钮/面板风格一致。

## 数据结构目标

下一步应扩展 `AssetMetadata`，让布局信息进入 theme，而不是散落在 Vue CSS 里。

建议结构：

```ts
interface AssetMetadata {
  type: '9slice' | 'fixed-aspect'
  sprite: SpritePosition
  slice?: SliceConfig
  contentInset?: {
    top: number
    right: number
    bottom: number
    left: number
  }
  textOffset?: {
    x?: number
    y?: number
  }
  defaultSize: string
  minSize?: string
  category: 'button' | 'card' | 'panel' | 'decoration' | 'icon'
  fit?: 'stretch-x' | 'stretch-y' | 'stretch-both' | 'fixed-aspect'
}
```

## 工作顺序

1. 拉取 `git@github.com:rainlotus97/woyuxiuxian.git` 到 `/Users/serein/projects/woyuxiuxian`。
2. 切到 `feat/fresh-repo-snapshot` 分支。
3. 阅读 `woyuxiuxian` 的页面、组件、资源、路由和样式，整理真实 UI 需求清单。
4. 对齐 `xianxia-ui` 的组件范围：哪些直接用于 `woyuxiuxian`，哪些只是 demo，应删除或降级。
5. 定义 theme schema：补 `contentInset`、`textOffset`、`fit`、`icon` 分类。
6. 调整 `useAtlasSprite`：除 `componentStyle` 外，再返回 `contentStyle`。
7. 调整 `XButton`：修正文字偏高，增加图标位置。
8. 调整 `XCard`：标题和正文按 token 内容区布局。
9. 调整 `XPanel`：横幅/方形分 variant 布局。
10. 根据 `woyuxiuxian` 的业务语义生成第一版图标 atlas。
11. 把图标 token 写入 theme。
12. 新增 `XIcon`。
13. 更新示例页，展示按钮、卡片、面板、图标组合。
14. 在 `woyuxiuxian` 中接入一处真实页面验证，而不只是在 `xianxia-ui` demo 中验证。
15. 用截图验收各尺寸是否自然。
16. 整理 `xianxia-ui` 为独立仓库，并准备提交到 `rainlotus97` 用户下的新 GitHub 仓库。

## 本阶段完成标准

满足以下条件才算完成：

- `npm run build` 通过。
- 示例页中按钮文字视觉居中。
- 卡片文字落在合理内容区，不压边框和云纹。
- 横幅面板、方形面板内容位置自然。
- 至少 12 个同风格 UI 图标进入 atlas，并可通过 `XIcon` 使用。
- 图标清单覆盖 `woyuxiuxian` 中真实出现的丹药、装备、功法、资源、功能入口等概念。
- 所有 token 坐标、slice、contentInset 都记录在 `theme.json`，不是写死在组件 CSS 中。
- 截图检查桌面宽度下无明显错位、裁切错误、品红残边。
- `woyuxiuxian` 的至少一个真实页面成功接入 `xianxia-ui` 组件。
- `xianxia-ui` 具备独立仓库提交条件：README、STATUS、goal、package 信息、构建脚本和示例页都能解释当前用途。

## 暂不做

- 不做完整设计系统文档。
- 不做暗黑主题。
- 不做复杂动画。
- 不做 Godot 导出格式。
- 不做自动可视化切图工具重构，除非手动配置已经明显拖慢流程。
- 不在没有阅读 `woyuxiuxian` 真实需求前继续扩展大量泛用组件。
