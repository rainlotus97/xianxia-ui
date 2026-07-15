<template>
  <nav class="x-tab-bar" :style="tabBarStyle" aria-label="游戏导航">
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      class="x-tab-bar__item"
      :class="{ 'x-tab-bar__item--active': modelValue === item.value }"
      :disabled="item.disabled"
      :aria-current="modelValue === item.value ? 'page' : undefined"
      @click="select(item)"
    >
      <span class="x-tab-bar__icon"><XIcon :icon="item.icon" size="1.18rem" /></span>
      <span>{{ item.label }}</span>
    </button>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import XIcon from './XIcon.vue'
import type { XTabItem } from '../types'

const props = defineProps<{
  modelValue: string
  items: XTabItem[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  select: [item: XTabItem]
}>()

const tabBarStyle = computed(() => ({ '--x-tab-count': Math.max(1, props.items.length) }))

function select(item: XTabItem) {
  if (item.disabled) return
  emit('update:modelValue', item.value)
  emit('select', item)
}
</script>

<style scoped>
.x-tab-bar {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--x-tab-count, 5), minmax(0, 1fr));
  gap: .28rem;
  padding: .38rem;
  border: 1px solid rgba(101, 152, 145, .36);
  border-radius: 1.15rem;
  background: rgba(250, 253, 249, .86);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .72);
}

.x-tab-bar::before { content: ''; position: absolute; inset: .26rem; border: 1px solid rgba(111, 170, 157, .2); border-radius: .88rem; pointer-events: none; }
.x-tab-bar__item { position: relative; z-index: 1; display: grid; justify-items: center; gap: .14rem; min-width: 0; padding: .34rem .2rem; border: 1px solid transparent; border-radius: .78rem; background: transparent; color: rgba(62, 102, 96, .64); font-family: inherit; font-size: .62rem; line-height: 1.1; cursor: pointer; transition: color .15s ease, border-color .15s ease, background .15s ease, transform .15s ease; }
.x-tab-bar__icon { display: grid; place-items: center; width: 1.85rem; height: 1.85rem; border: 1px solid rgba(101, 152, 145, .18); border-radius: 50%; color: #618f84; }
.x-tab-bar__item--active { border-color: rgba(190, 147, 58, .46); background: rgba(255, 251, 237, .8); color: #916725; }
.x-tab-bar__item--active .x-tab-bar__icon { border-color: rgba(190, 147, 58, .46); color: #a57427; }
.x-tab-bar__item:hover:not(:disabled) { color: #467d72; background: rgba(237, 248, 242, .72); }
.x-tab-bar__item:active:not(:disabled) { transform: translateY(1px); }
.x-tab-bar__item:focus-visible { outline: 2px solid rgba(190, 147, 58, .7); outline-offset: 2px; }
.x-tab-bar__item:disabled { opacity: .42; cursor: not-allowed; }

@media (max-width: 22rem) { .x-tab-bar { gap: .14rem; padding: .3rem; } .x-tab-bar__item { padding-inline: .06rem; font-size: .56rem; } }
</style>
