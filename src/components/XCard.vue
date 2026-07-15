<template>
  <div class="x-card" :class="`x-card--${tone}`" :style="cardStyle">
    <div v-if="$slots.background" class="x-card__background">
      <slot name="background" />
    </div>
    <div class="x-card__content">
      <div v-if="$slots.title" class="x-card__title">
        <slot name="title" />
      </div>
      <div v-if="$slots.content || $slots.default" class="x-card__body">
        <slot name="content">
          <slot />
        </slot>
      </div>
      <div v-if="$slots.footer" class="x-card__footer">
        <slot name="footer" />
      </div>
    </div>
  </div>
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
const cardStyle = computed(() => ({ width: props.size }))
</script>

<style scoped>
.x-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 12rem;
  overflow: hidden;
  border: 1px solid rgba(207, 176, 100, 0.36);
  border-radius: 1rem;
  background: rgba(249, 253, 248, 0.78);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.62), 0 0.8rem 1.8rem rgba(80, 125, 112, 0.08);
}

.x-card::before {
  content: '';
  position: absolute;
  inset: 0.44rem;
  border: 1px solid rgba(117, 174, 157, 0.22);
  border-radius: 0.72rem;
  pointer-events: none;
}

.x-card--gold { border-color: rgba(207, 165, 75, 0.44); background: rgba(255, 251, 237, 0.82); }
.x-card--mist { border-color: rgba(126, 158, 163, 0.36); background: rgba(248, 252, 252, 0.82); }
.x-card--rose { border-color: rgba(191, 122, 136, 0.34); background: rgba(255, 248, 249, 0.82); }

.x-card__background {
  position: absolute;
  inset: 0;
  z-index: 0;
  opacity: 0.12;
  overflow: hidden;
}

.x-card__background img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.x-card__content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  min-width: 0;
  min-height: 100%;
  padding: 1.42rem 1.3rem 1.25rem;
}

.x-card__title {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: #486f68;
  font-family: "Ma Shan Zheng", cursive, "PingFang SC", sans-serif;
  font-size: 1.28rem;
  letter-spacing: 0.08em;
}

.x-card__body {
  min-width: 0;
  color: rgba(57, 92, 87, 0.82);
  font-size: 0.9rem;
  line-height: 1.7;
}

.x-card__footer {
  margin-top: auto;
  padding-top: 0.7rem;
  border-top: 1px solid rgba(117, 174, 157, 0.18);
}
</style>
