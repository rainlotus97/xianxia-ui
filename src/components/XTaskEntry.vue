<template>
  <component
    :is="interactive ? 'button' : 'article'"
    class="x-task-entry"
    :class="[`x-task-entry--${tone}`, `x-task-entry--${state}`, { 'x-task-entry--interactive': interactive }]"
    :type="interactive ? 'button' : undefined"
    :disabled="state === 'locked' || undefined"
    @click="interactive && state !== 'locked' && $emit('click')"
  >
    <span class="x-task-entry__rail" aria-hidden="true"></span>
    <span class="x-task-entry__icon">
      <slot name="icon"><XIcon :icon="icon" size="1.25rem" /></slot>
    </span>
    <span class="x-task-entry__copy">
      <span class="x-task-entry__title-row"><strong>{{ title }}</strong><em v-if="tag">{{ tag }}</em></span>
      <span v-if="description" class="x-task-entry__description">{{ description }}</span>
      <span v-if="progressMax > 0" class="x-task-entry__progress" aria-hidden="true"><i :style="{ width: `${percentage}%` }"></i></span>
    </span>
    <span class="x-task-entry__end">
      <span v-if="reward" class="x-task-entry__reward">{{ reward }}</span>
      <XIcon v-if="state === 'active'" icon="chevron-right" size="1rem" />
      <XIcon v-else-if="state === 'ready'" icon="gift" size="1rem" />
      <XIcon v-else-if="state === 'locked'" icon="lock" size="0.9rem" />
      <span v-else class="x-task-entry__done">已成</span>
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import XIcon from './XIcon.vue'
import type { XIconName } from '../types'

const props = withDefaults(defineProps<{
  title: string
  description?: string
  tag?: string
  reward?: string
  progress?: number
  progressMax?: number
  icon?: XIconName
  tone?: 'jade' | 'gold' | 'rose' | 'stone'
  state?: 'active' | 'ready' | 'done' | 'locked'
  interactive?: boolean
}>(), {
  description: '', tag: '', reward: '', progress: 0, progressMax: 0,
  icon: 'scroll', tone: 'jade', state: 'active', interactive: true
})

defineEmits<{ click: [] }>()
const percentage = computed(() => Math.min(100, Math.max(0, props.progressMax ? props.progress / props.progressMax * 100 : 0)))
</script>

<style scoped>
.x-task-entry {
  --x-task-line: rgba(104, 159, 147, 0.38);
  --x-task-ink: #386d65;
  position: relative;
  display: grid;
  container-type: inline-size;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  width: 100%;
  min-height: 4.5rem;
  gap: 0.82rem;
  padding: 0.72rem 0.86rem;
  border: 1px solid var(--x-task-line);
  border-radius: 1.18rem;
  background: rgba(250, 253, 249, 0.84);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .7);
  color: var(--x-task-ink);
  text-align: left;
}

.x-task-entry::before { content: ''; position: absolute; pointer-events: none; }
.x-task-entry::before { inset: .32rem; border: 1px solid color-mix(in srgb, var(--x-task-line) 52%, transparent); border-radius: .88rem; }
.x-task-entry--interactive { cursor: pointer; transition: border-color .15s ease, transform .15s ease, background .15s ease; }
.x-task-entry--interactive:hover:not(:disabled) { border-color: color-mix(in srgb, var(--x-task-ink) 68%, #d1aa58); background: rgba(245, 251, 247, 0.98); }
.x-task-entry--interactive:active:not(:disabled) { transform: translateY(1px); }
.x-task-entry:focus-visible { outline: 2px solid #c99e4d; outline-offset: 2px; }

.x-task-entry__rail { display: none; }
.x-task-entry__icon { display: grid; place-items: center; width: 2.55rem; height: 2.55rem; border: 1px solid color-mix(in srgb, var(--x-task-line) 60%, transparent); border-radius: .7rem; background: color-mix(in srgb, var(--x-task-line) 9%, transparent); color: var(--x-task-ink); }
.x-task-entry__copy { display: grid; gap: 0.22rem; min-width: 0; }
.x-task-entry__title-row { display: flex; align-items: center; gap: 0.42rem; min-width: 0; }
.x-task-entry strong { overflow: hidden; color: var(--x-task-ink); font-size: 0.88rem; font-weight: 650; line-height: 1.25; text-overflow: ellipsis; white-space: nowrap; }
.x-task-entry em { padding: 0.14rem 0.38rem; border: 1px solid var(--x-task-line); border-radius: 999px; color: var(--x-task-ink); font-size: 0.58rem; font-style: normal; line-height: 1; white-space: nowrap; }
.x-task-entry__description { overflow: hidden; color: color-mix(in srgb, var(--x-task-ink) 70%, transparent); font-size: 0.68rem; line-height: 1.25; text-overflow: ellipsis; white-space: nowrap; }
.x-task-entry__progress { display: block; width: min(100%, 8rem); height: 0.2rem; margin-top: 0.12rem; background: color-mix(in srgb, var(--x-task-line) 45%, transparent); }
.x-task-entry__progress i { display: block; height: 100%; background: var(--x-task-ink); }
.x-task-entry__end { display: grid; justify-items: end; gap: 0.22rem; padding-right: .16rem; color: var(--x-task-ink); }
.x-task-entry__reward { color: #9b702b; font-size: 0.64rem; white-space: nowrap; }
.x-task-entry__done { color: rgba(70, 111, 103, .62); font-size: .66rem; white-space: nowrap; }
.x-task-entry--gold { --x-task-line: rgba(187, 139, 49, .4); --x-task-ink: #9a6c26; }
.x-task-entry--rose { --x-task-line: rgba(181, 91, 108, .36); --x-task-ink: #a15b69; }
.x-task-entry--stone { --x-task-line: rgba(95, 133, 142, .38); --x-task-ink: #597982; }
.x-task-entry--ready { background: rgba(255, 250, 234, .78); }
.x-task-entry--done { opacity: .66; }
.x-task-entry--locked { opacity: .48; cursor: not-allowed; }

@media (max-width: 20rem) { .x-task-entry { gap: .5rem; padding-inline: .55rem; } .x-task-entry__reward { display: none; } }
</style>
