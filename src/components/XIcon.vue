<template>
  <span
    class="x-icon"
    :style="iconSizeStyle"
    :role="label ? 'img' : undefined"
    :aria-label="label || undefined"
    :aria-hidden="label ? undefined : 'true'"
  >
    <span v-if="asset" class="x-icon__asset" :style="componentStyle"></span>
    <svg
      v-else
      class="x-icon__glyph"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      stroke-width="2.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      focusable="false"
    >
      <path v-for="path in iconPaths" :key="path" :d="path" />
    </svg>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useAtlasSprite } from '../composables/useAtlasSprite'
import { useTheme } from '../composables/useTheme'
import type { XIconName } from '../types'

interface Props {
  token?: string
  icon?: XIconName
  size?: string | number
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  icon: 'spark',
  size: '1.5rem'
})

const { getAsset, atlasUrl } = useTheme()
const asset = computed(() => props.token ? getAsset(props.token) : null)
const { componentStyle } = useAtlasSprite(asset, atlasUrl, typeof props.size === 'number' ? `${props.size}px` : props.size)

const iconSizeStyle = computed(() => ({
  width: typeof props.size === 'number' ? `${props.size}px` : props.size,
  height: typeof props.size === 'number' ? `${props.size}px` : props.size
}))

const PATHS: Record<XIconName, string[]> = {
  cultivation: [
    'M32 53c0-14 0-25 10-36',
    'M32 53c0-10-4-18-13-25',
    'M32 44c7-7 14-8 21-7',
    'M32 36c-5-6-11-8-18-7',
    'M32 11c3 4 3 8 0 12-3-4-3-8 0-12Z'
  ],
  pill: [
    'M25 13h14',
    'M27 13v7l-7 9a13 13 0 0 0 10 21h4a13 13 0 0 0 10-21l-7-9v-7',
    'M22 35c6 3 14 3 20 0',
    'M29 9h6'
  ],
  sword: [
    'M39 8 56 25 31 50 21 40 39 8Z',
    'M21 40 15 46',
    'M12 50h15',
    'M23 37 34 48'
  ],
  armor: [
    'M24 11 32 16 40 11l9 8-4 12 4 22H23l4-22-4-12 1-8Z',
    'M27 19h10',
    'M26 32h12',
    'M25 42h14',
    'M32 16v36'
  ],
  jade: [
    'M28 8h8',
    'M30 8v6',
    'M34 8v6',
    'M32 14 45 24l-3 14c-1 8-5 14-10 19-5-5-9-11-10-19l-3-14 13-10Z',
    'M24 27h16',
    'M26 36h12',
    'M29 44h6'
  ],
  scroll: [
    'M18 14h27a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H18a5 5 0 0 1-5-5V19a5 5 0 0 1 5-5Z',
    'M20 22h20',
    'M20 30h16',
    'M20 38h19',
    'M20 46h10'
  ],
  'spirit-stone': [
    'M32 8 49 20l-5 28-12 8-12-8-5-28L32 8Z',
    'M32 8v48',
    'M15 20h34',
    'M20 48h24'
  ],
  herb: [
    'M32 54c0-15 1-28 12-42',
    'M32 39c-7-7-14-9-20-7 4 8 10 11 20 11',
    'M35 30c7-7 14-9 19-7-3 8-10 12-19 12',
    'M32 18c-6-5-10-10-9-15 7 1 11 6 9 15'
  ],
  alchemy: [
    'M24 10h16',
    'M27 10v10l-11 18a15 15 0 0 0 13 15h6a15 15 0 0 0 13-15L37 20V10',
    'M19 39h26',
    'M26 47h12',
    'M49 18c4 3 5 7 3 11'
  ],
  forge: [
    'M12 47h40',
    'M20 47V35h24v12',
    'M24 35 38 21',
    'M38 21l8 8',
    'M40 15l9 9',
    'M17 29h14'
  ],
  sect: [
    'M10 52h44',
    'M15 52V27l17-14 17 14v25',
    'M24 52V37h16v15',
    'M20 29h24',
    'M27 23h10'
  ],
  map: [
    'm12 17 13-5 14 5 13-5v35l-13 5-14-5-13 5V17Z',
    'M25 12v35',
    'M39 17v35',
    'M31 25c6 0 9 3 9 7-5 1-8 4-9 9-5-2-8-5-8-10 0-4 3-6 8-6Z'
  ],
  backpack: [
    'M21 23v-4a11 11 0 0 1 22 0v4',
    'M17 23h30l4 29H13l4-29Z',
    'M24 33h16',
    'M26 42h12',
    'M27 19h10'
  ],
  settings: [
    'm32 9 4 5 7 1 2 6 6 4-1 7 5 5-5 5 1 7-6 4-2 6-7 1-4 5-4-5-7-1-2-6-6-4 1-7-5-5 5-5-1-7 6-4 2-6 7-1 4-5Z',
    'M32 24a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z'
  ],
  gift: [
    'M13 27h38v25H13V27Z',
    'M32 27v25',
    'M11 20h42v9H11v-9Z',
    'M32 20c-8-1-14-4-14-9 0-3 3-5 6-3 5 3 8 12 8 12Z',
    'M32 20c8-1 14-4 14-9 0-3-3-5-6-3-5 3-8 12-8 12Z'
  ],
  lock: [
    'M18 29h28v23H18V29Z',
    'M23 29v-7a9 9 0 0 1 18 0v7',
    'M32 38v6'
  ],
  'chevron-right': [
    'M24 14 42 32 24 50'
  ],
  mission: [
    'M18 9h25l7 7v38H18V9Z',
    'M43 9v8h7',
    'M25 28h18',
    'M25 37h18',
    'M25 46h11',
    'm21 27 2 2 4-5'
  ],
  crown: [
    'M13 20 22 28l10-16 10 16 9-8-4 28H17l-4-28Z',
    'M17 53h30',
    'M22 42h20'
  ],
  close: [
    'M17 17 47 47',
    'M47 17 17 47'
  ],
  spark: [
    'M32 7 35 25l17 7-17 7-3 18-3-18-17-7 17-7 3-18Z'
  ]
}

const iconPaths = computed(() => PATHS[props.icon])
</script>

<style scoped>
.x-icon {
  display: inline-grid;
  place-items: center;
  flex: 0 0 auto;
  vertical-align: middle;
  line-height: 0;
}

.x-icon__asset,
.x-icon__glyph {
  display: block;
  width: 100%;
  height: 100%;
}

.x-icon__asset {
  background-position: center;
  background-repeat: no-repeat;
  background-size: contain;
}
</style>
