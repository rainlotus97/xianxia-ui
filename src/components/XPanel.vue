<template>
  <section class="x-panel" :class="`x-panel--${tone}`" :style="panelStyle">
    <div class="x-panel__content">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  /** 保留兼容性；line 模式不再读取 atlas */
  token?: string
  size?: string
  tone?: 'jade' | 'gold' | 'mist' | 'rose'
}

const props = withDefaults(defineProps<Props>(), { tone: 'jade' })
const panelStyle = computed(() => ({ width: props.size }))
</script>

<style scoped>
.x-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 11rem;
  overflow: hidden;
  border: 1px solid rgba(207, 176, 100, 0.38);
  border-radius: 1.05rem;
  background: rgba(249, 253, 248, 0.8);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.66), 0 0.9rem 2rem rgba(80, 125, 112, 0.08);
}

.x-panel::before {
  content: '';
  position: absolute;
  inset: 0.5rem;
  border: 1px solid rgba(117, 174, 157, 0.2);
  border-radius: 0.78rem;
  pointer-events: none;
}

.x-panel::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 4.2rem;
  height: 0.34rem;
  border-right: 1px solid rgba(207, 176, 100, 0.62);
  border-left: 1px solid rgba(207, 176, 100, 0.62);
  transform: translateX(-50%);
  pointer-events: none;
}

.x-panel--gold { border-color: rgba(207, 165, 75, 0.46); background: rgba(255, 251, 237, 0.84); }
.x-panel--mist { border-color: rgba(126, 158, 163, 0.38); background: rgba(248, 252, 252, 0.84); }
.x-panel--rose { border-color: rgba(191, 122, 136, 0.36); background: rgba(255, 248, 249, 0.84); }

.x-panel__content {
  position: relative;
  z-index: 1;
  min-width: 0;
  min-height: 100%;
  padding: 1.55rem 1.35rem 1.45rem;
  color: rgba(57, 92, 87, 0.84);
  font-family: "PingFang SC", -apple-system, sans-serif;
}
</style>
