/**
 * 组件资产类型定义 - 基于 atlas sprite sheet
 */

/** 资产类型 */
export type AssetType = '9slice' | 'fixed-aspect'

/** 组件分类 */
export type ComponentCategory = 'button' | 'card' | 'panel' | 'decoration' | 'icon'

/** 资产在运行时的缩放策略 */
export type AssetFit = 'stretch-x' | 'stretch-y' | 'stretch-both' | 'fixed-aspect'

/** 内容相对于母版外缘的安全区 */
export interface ContentInset {
  top: number
  right: number
  bottom: number
  left: number
}

/** 动态文字或内容的视觉微调，单位与 sprite 像素一致 */
export interface ContentOffset {
  x?: number
  y?: number
}

/** 内容在安全区中的主对齐方式 */
export type ContentAlign = 'start' | 'center' | 'between'

/** 内置语义图标，生成图标 atlas 接入后仍可用同名 token 覆盖 */
export type XIconName =
  | 'cultivation'
  | 'pill'
  | 'sword'
  | 'armor'
  | 'jade'
  | 'scroll'
  | 'spirit-stone'
  | 'herb'
  | 'alchemy'
  | 'forge'
  | 'sect'
  | 'map'
  | 'backpack'
  | 'settings'
  | 'gift'
  | 'lock'
  | 'chevron-right'
  | 'mission'
  | 'crown'
  | 'close'
  | 'spark'

export type XTone = 'jade' | 'gold' | 'rose' | 'stone'

export interface XResourceItem {
  label: string
  value: string | number
  suffix?: string
  icon?: XIconName
  tone?: XTone
}

export interface XCultivationMetric {
  label: string
  value: string | number
  icon?: XIconName
  tone?: XTone
}

export interface XTabItem {
  value: string
  label: string
  icon: XIconName
  disabled?: boolean
}

/** 物品类型，图标资产按具体 item id 一对一绑定，不按类型复用。 */
export type XItemCategory = 'weapon' | 'armor' | 'accessory' | 'pill' | 'herb' | 'material'

export type XItemQuality = 'common' | 'fine' | 'rare' | 'epic' | 'legendary'

export type XEquipmentSlot = 'weapon' | 'armor' | 'accessory1' | 'accessory2'

export interface XItem {
  id: string
  name: string
  category: XItemCategory
  quality: XItemQuality
  quantity?: number
  level?: number
  iconSrc?: string
  iconSheet?: string
  iconFrame?: { x: number; y: number; width: number; height: number; sheetWidth: number; sheetHeight: number }
  assetKey?: string
  assetPath?: string
  /** 尚未接入位图时用于页面预览的语义占位，不作为正式资产。 */
  placeholderGlyph?: string
  description?: string
  stats?: Record<string, string | number>
  artPrompt?: string
}

export interface XEquipmentSlotState {
  slot: XEquipmentSlot
  label: string
  item?: XItem
  candidates?: XItem[]
}

export interface XCharacterStat {
  key: string
  label: string
  value: string | number
  bonus?: string | number
  tone?: XTone
}

export interface XProgressionResource {
  label: string
  value: string | number
  icon?: XIconName
  tone?: XTone
}

export interface XUpgradeMaterial {
  id: string
  label: string
  owned: number
  required: number
  iconSrc?: string
  iconSheet?: string
  iconFrame?: { x: number; y: number; width: number; height: number; sheetWidth: number; sheetHeight: number }
  placeholderGlyph?: string
  tone?: XTone
}

/** 9-slice 切片配置 */
export interface SliceConfig {
  top: number
  right: number
  bottom: number
  left: number
}

/** Atlas 中的精灵位置 */
export interface SpritePosition {
  /** 在 atlas 中的 x 坐标 (px) */
  x: number
  /** 在 atlas 中的 y 坐标 (px) */
  y: number
  /** 精灵宽度 (px) */
  width: number
  /** 精灵高度 (px) */
  height: number
}

/** 资产元数据 - 引用 atlas 坐标，由运行时裁出透明子图 */
export interface AssetMetadata {
  /** 资产类型 */
  type: AssetType
  /** 在 atlas 中的位置 */
  sprite: SpritePosition
  /** 9-slice 配置（仅 type=9slice 时有效） */
  slice?: SliceConfig
  /** 动态内容的安全区，使用 source sprite 像素 */
  contentInset?: ContentInset
  /** 内容的视觉偏移，使用 source sprite 像素 */
  textOffset?: ContentOffset
  /** 内容在安全区中的主对齐方式 */
  contentAlign?: ContentAlign
  /** 组件缩放策略 */
  fit?: AssetFit
  /** 默认尺寸（rem） */
  defaultSize: string
  /** 建议的最小尺寸，避免角饰和内容区互相挤压 */
  minSize?: string
  /** 组件分类 */
  category: ComponentCategory
}

/** 主题配置 */
export interface ThemeManifest {
  /** 主题名称 */
  name: string
  /** 主题版本 */
  version: string
  /** Atlas 图片路径 */
  atlasPath: string
  /** Atlas 尺寸 */
  atlasSize: {
    width: number
    height: number
  }
  /** 资产映射表：token → 资产元数据 */
  assets: Record<string, AssetMetadata>
}
