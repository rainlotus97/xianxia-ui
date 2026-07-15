<template>
  <button
    class="x-button"
    :class="[`x-button--${tone}`, `x-button--${sizeTone}`, { 'x-button--disabled': disabled, 'x-button--block': block, 'x-button--icon-only': iconOnly }]"
    :style="buttonStyle"
    :disabled="disabled"
    @click="handleClick"
  >
    <span class="x-button__content">
      <span v-if="$slots.icon" class="x-button__icon">
        <slot name="icon" />
      </span>
      <span v-if="!iconOnly" class="x-button__label"><slot /></span>
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  /** 保留兼容性；line 模式不再读取 atlas */
  token?: string
  /** 自定义宽度，例如 12rem */
  size?: string
  disabled?: boolean
  block?: boolean
  iconOnly?: boolean
  tone?: 'jade' | 'gold' | 'rose' | 'stone'
  sizeTone?: 'sm' | 'md' | 'lg'
}

const props = withDefaults(defineProps<Props>(), {
  disabled: false,
  block: false,
  iconOnly: false,
  tone: 'jade',
  sizeTone: 'md'
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const buttonStyle = computed(() => ({
  width: props.block ? undefined : props.size,
  maxWidth: props.block ? '100%' : undefined
}))

const handleClick = (event: MouseEvent) => {
  if (!props.disabled) emit('click', event)
}
</script>

<style scoped>
.x-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 10rem;
  min-height: 3.45rem;
  padding: 0.25rem 1.2rem;
  border: 1px solid rgba(99, 153, 141, 0.54);
  border-radius: 0.62rem;
  background: rgba(248, 252, 248, 0.9);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.52);
  color: #4b8075;
  font-family: "Ma Shan Zheng", cursive, "PingFang SC", sans-serif;
  font-size: 1.04rem;
  letter-spacing: 0.1em;
  cursor: pointer;
  user-select: none;
  transition: transform 0.15s ease, opacity 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;
  appearance: none;
  outline: none;
}

.x-button::before {
  content: '';
  position: absolute;
  inset: 0.3rem 0.38rem;
  border-top: 1px solid rgba(119, 176, 159, 0.48);
  border-bottom: 1px solid rgba(119, 176, 159, 0.32);
  border-radius: 0.3rem;
  pointer-events: none;
}

.x-button--gold { color: #9b6e24; border-color: rgba(207, 165, 75, 0.66); background: rgba(255, 250, 233, 0.92); }
.x-button--rose { color: #9a6170; border-color: rgba(191, 122, 136, 0.52); background: rgba(255, 247, 248, 0.9); }
.x-button--stone { color: #5c7a82; border-color: rgba(126, 158, 163, 0.52); background: rgba(246, 251, 251, 0.9); }
.x-button--sm { min-height: 2.7rem; min-width: 8rem; font-size: 0.88rem; }
.x-button--lg { min-height: 4rem; font-size: 1.16rem; }
.x-button--block { width: 100%; }
.x-button--icon-only { min-width: 3.45rem; width: 3.45rem; padding: 0.25rem; }
.x-button--icon-only::before { inset-inline: 0.28rem; }

.x-button:hover:not(.x-button--disabled) {
  transform: translateY(-1px);
  border-color: rgba(66, 132, 118, 0.76);
  background: rgba(255, 255, 251, 0.98);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.76), 0 0.35rem 0.8rem rgba(80, 125, 112, 0.1);
}

.x-button:active:not(.x-button--disabled) { transform: translateY(0); }

.x-button--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.x-button__content {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-width: 0;
  transform: translateY(0.08rem);
}

.x-button__label { white-space: nowrap; }

.x-button__icon {
  display: inline-grid;
  place-items: center;
  width: 1.1em;
  height: 1.1em;
  flex: 0 0 auto;
}

.x-button__icon :deep(svg),
.x-button__icon :deep(img) {
  width: 100%;
  height: 100%;
}
</style>
