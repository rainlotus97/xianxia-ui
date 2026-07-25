/**
 * Xianxia UI 组件库入口
 */

import type { App } from 'vue'
import XButton from './components/XButton.vue'
import XCard from './components/XCard.vue'
import XPanel from './components/XPanel.vue'
import XIcon from './components/XIcon.vue'
import XStatChip from './components/XStatChip.vue'
import XProgressBar from './components/XProgressBar.vue'
import XAnnouncement from './components/XAnnouncement.vue'
import XDialog from './components/XDialog.vue'
import XAvatarFrame from './components/XAvatarFrame.vue'
import XTaskEntry from './components/XTaskEntry.vue'
import XActivityPanel from './components/XActivityPanel.vue'
import XPlayerHud from './components/XPlayerHud.vue'
import XTabBar from './components/XTabBar.vue'
import XCultivationPanel from './components/XCultivationPanel.vue'
import XItemArt from './components/XItemArt.vue'
import XInventoryPanel from './components/XInventoryPanel.vue'
import XEquipmentPanel from './components/XEquipmentPanel.vue'
import XUpgradePanel from './components/XUpgradePanel.vue'

// 导出组件
export { XButton, XCard, XPanel, XIcon, XStatChip, XProgressBar, XAnnouncement, XDialog, XAvatarFrame, XTaskEntry, XActivityPanel, XPlayerHud, XTabBar, XCultivationPanel, XItemArt, XInventoryPanel, XEquipmentPanel, XUpgradePanel }

// 导出 composables
export { useTheme } from './composables/useTheme'
export type { ThemeLoadOptions } from './composables/useTheme'
export { useAtlasSprite } from './composables/useAtlasSprite'

// 导出类型
export type * from './types'

// Vue 插件
export default {
  install(app: App) {
    app.component('XButton', XButton)
    app.component('XCard', XCard)
    app.component('XPanel', XPanel)
    app.component('XIcon', XIcon)
    app.component('XStatChip', XStatChip)
    app.component('XProgressBar', XProgressBar)
    app.component('XAnnouncement', XAnnouncement)
    app.component('XDialog', XDialog)
    app.component('XAvatarFrame', XAvatarFrame)
    app.component('XTaskEntry', XTaskEntry)
    app.component('XActivityPanel', XActivityPanel)
    app.component('XPlayerHud', XPlayerHud)
    app.component('XTabBar', XTabBar)
    app.component('XCultivationPanel', XCultivationPanel)
    app.component('XItemArt', XItemArt)
    app.component('XInventoryPanel', XInventoryPanel)
    app.component('XEquipmentPanel', XEquipmentPanel)
    app.component('XUpgradePanel', XUpgradePanel)
  }
}
