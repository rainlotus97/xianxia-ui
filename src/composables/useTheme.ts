/**
 * useTheme - 主题管理
 */

import { ref, readonly } from 'vue'
import type { ThemeManifest, AssetMetadata } from '../types'

// 全局主题状态
const currentTheme = ref<ThemeManifest | null>(null)
const atlasUrl = ref<string>('')

export interface ThemeLoadOptions {
  /** Override the package asset base URL when assets are hosted separately. */
  assetBaseUrl?: string
}

export function useTheme() {
  /**
   * 加载主题
   */
  const loadTheme = async (themeName: string = 'default', options: ThemeLoadOptions = {}) => {
    try {
      // 动态导入主题配置
      const themeModule = await import(`../assets/themes/${themeName}/theme.json`)
      const manifest: ThemeManifest = themeModule.default

      currentTheme.value = manifest
      if (options.assetBaseUrl) {
        atlasUrl.value = new URL(manifest.atlasPath, options.assetBaseUrl).href
      } else if (import.meta.env.DEV) {
        atlasUrl.value = manifest.atlasPath
      } else {
        atlasUrl.value = new URL(manifest.atlasPath, import.meta.url).href
      }

      console.log(`[XianxiaUI] Theme "${themeName}" loaded`)
    } catch (error) {
      console.error(`[XianxiaUI] Failed to load theme "${themeName}":`, error)
      throw error
    }
  }

  /**
   * 获取资产元数据
   */
  const getAsset = (token: string): AssetMetadata | null => {
    if (!currentTheme.value) {
      console.warn('[XianxiaUI] Theme not loaded')
      return null
    }

    const asset = currentTheme.value.assets[token]
    if (!asset) {
      console.warn(`[XianxiaUI] Asset "${token}" not found`)
      return null
    }

    return asset
  }

  /**
   * 切换主题
   */
  const setTheme = async (themeName: string, options: ThemeLoadOptions = {}) => {
    await loadTheme(themeName, options)
  }

  return {
    currentTheme: readonly(currentTheme),
    atlasUrl: readonly(atlasUrl),
    loadTheme,
    getAsset,
    setTheme
  }
}
