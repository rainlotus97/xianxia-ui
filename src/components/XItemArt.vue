<template>
  <span class="x-item-art" :class="`x-item-art--${tone}`" :style="{ '--x-item-art-size': size }">
    <img v-if="iconSrc" :src="iconSrc" :alt="alt" />
    <span
      v-else-if="iconSheet && iconFrame"
      class="x-item-art__sheet"
      :style="sheetStyle"
      role="img"
      :aria-label="alt"
    ></span>
    <span v-else class="x-item-art__placeholder" aria-hidden="true">{{ placeholderGlyph || '物' }}</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { XTone } from '../types'

const props = withDefaults(defineProps<{
  iconSrc?: string
  iconSheet?: string
  iconFrame?: { x: number; y: number; width: number; height: number; sheetWidth: number; sheetHeight: number }
  alt?: string
  placeholderGlyph?: string
  tone?: XTone
  size?: string
}>(), {
  alt: '',
  tone: 'jade',
  size: '3.4rem'
})

const sheetStyle = computed(() => {
  if (!props.iconSheet || !props.iconFrame) return {}
  const frame = props.iconFrame
  return {
    backgroundImage: `url(${props.iconSheet})`,
    backgroundSize: `${frame.sheetWidth / frame.width * 100}% ${frame.sheetHeight / frame.height * 100}%`,
    backgroundPosition: `${frame.x / (frame.sheetWidth - frame.width) * 100 || 0}% ${frame.y / (frame.sheetHeight - frame.height) * 100 || 0}%`
  }
})
</script>

<style scoped>
.x-item-art {
  --x-item-art-line: rgba(91, 151, 138, .38);
  --x-item-art-glow: rgba(125, 191, 166, .2);
  position: relative;
  display: grid;
  place-items: center;
  width: var(--x-item-art-size);
  height: var(--x-item-art-size);
  flex: 0 0 auto;
  overflow: hidden;
  border: 1px solid var(--x-item-art-line);
  border-radius: 1rem;
  background:
    radial-gradient(circle at 50% 28%, var(--x-item-art-glow), transparent 58%),
    linear-gradient(145deg, rgba(255, 252, 238, .92), rgba(219, 239, 227, .82));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .82), 0 .3rem .8rem rgba(75, 115, 104, .08);
}

.x-item-art::after {
  content: '';
  position: absolute;
  inset: .24rem;
  border: 1px solid color-mix(in srgb, var(--x-item-art-line) 58%, transparent);
  border-radius: .78rem;
  pointer-events: none;
}

.x-item-art--gold { --x-item-art-line: rgba(191, 146, 57, .44); --x-item-art-glow: rgba(239, 198, 107, .24); background: linear-gradient(145deg, rgba(255, 249, 225, .96), rgba(239, 221, 177, .82)); }
.x-item-art--rose { --x-item-art-line: rgba(177, 94, 111, .38); --x-item-art-glow: rgba(220, 140, 154, .2); background: linear-gradient(145deg, rgba(255, 242, 244, .96), rgba(242, 216, 222, .84)); }
.x-item-art--stone { --x-item-art-line: rgba(95, 133, 142, .4); --x-item-art-glow: rgba(141, 183, 191, .22); background: linear-gradient(145deg, rgba(246, 251, 251, .96), rgba(220, 233, 235, .86)); }

.x-item-art img { position: relative; z-index: 1; display: block; width: 100%; height: 100%; object-fit: contain; }
.x-item-art__sheet { position: relative; z-index: 1; display: block; width: 100%; height: 100%; background-repeat: no-repeat; background-color: transparent; }
.x-item-art__placeholder { position: relative; z-index: 1; color: color-mix(in srgb, var(--x-item-art-line) 90%, #315c57); font-family: var(--font-game, serif); font-size: calc(var(--x-item-art-size) * .38); font-weight: 600; }
</style>
