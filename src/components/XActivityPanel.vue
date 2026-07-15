<template>
  <component
    :is="interactive ? 'button' : 'section'"
    class="x-activity-panel"
    :class="[`x-activity-panel--${tone}`, { 'x-activity-panel--interactive': interactive }]"
    :type="interactive ? 'button' : undefined"
    @click="interactive && $emit('click')"
  >
    <div v-if="$slots.background" class="x-activity-panel__background"><slot name="background" /></div>
    <div class="x-activity-panel__topline"><span>{{ eyebrow }}</span><span v-if="timeLeft" class="x-activity-panel__time">{{ timeLeft }}</span></div>
    <div class="x-activity-panel__body">
      <span class="x-activity-panel__sigil"><slot name="icon"><XIcon :icon="icon" size="1.65rem" /></slot></span>
      <span class="x-activity-panel__copy"><strong>{{ title }}</strong><small v-if="description">{{ description }}</small></span>
    </div>
    <div class="x-activity-panel__footer"><span v-if="reward" class="x-activity-panel__reward">{{ reward }}</span><span class="x-activity-panel__action"><slot name="action">前往 <XIcon icon="chevron-right" size=".9rem" /></slot></span></div>
  </component>
</template>

<script setup lang="ts">
import XIcon from './XIcon.vue'
import type { XIconName } from '../types'

withDefaults(defineProps<{
  title: string
  eyebrow?: string
  description?: string
  timeLeft?: string
  reward?: string
  icon?: XIconName
  tone?: 'jade' | 'gold' | 'rose' | 'stone'
  interactive?: boolean
}>(), {
  eyebrow: '限时活动', description: '', timeLeft: '', reward: '', icon: 'spark', tone: 'gold', interactive: true
})

defineEmits<{ click: [] }>()
</script>

<style scoped>
.x-activity-panel {
  --x-activity-line: rgba(184, 140, 55, .58);
  --x-activity-ink: #906323;
  position: relative;
  display: grid;
  min-height: 10.5rem;
  overflow: hidden;
  padding: .95rem;
  border: 1px solid var(--x-activity-line);
  border-radius: 1.2rem;
  background: linear-gradient(135deg, rgba(255, 251, 239, .94), rgba(246, 238, 210, .82));
  color: var(--x-activity-ink);
  text-align: left;
}

.x-activity-panel::before { content: ''; position: absolute; inset: .36rem; border: 1px solid color-mix(in srgb, var(--x-activity-line) 45%, transparent); border-radius: .94rem; pointer-events: none; }
.x-activity-panel--interactive { cursor: pointer; transition: transform .16s ease, border-color .16s ease; }
.x-activity-panel--interactive:hover { border-color: color-mix(in srgb, var(--x-activity-ink) 74%, #d1aa58); transform: translateY(-2px); }
.x-activity-panel--interactive:active { transform: translateY(1px); }
.x-activity-panel:focus-visible { outline: 2px solid #c99e4d; outline-offset: 2px; }
.x-activity-panel__background { position: absolute; z-index: 0; inset: 0; opacity: .12; }
.x-activity-panel__background :deep(img) { width: 100%; height: 100%; object-fit: cover; }
.x-activity-panel__topline, .x-activity-panel__body, .x-activity-panel__footer { position: relative; z-index: 1; }
.x-activity-panel__topline, .x-activity-panel__footer { display: flex; align-items: center; justify-content: space-between; gap: .5rem; color: color-mix(in srgb, var(--x-activity-ink) 74%, transparent); font-size: .62rem; }
.x-activity-panel__topline > span:first-child { letter-spacing: .12em; }
.x-activity-panel__time { padding: .16rem .42rem; border: 1px solid var(--x-activity-line); border-radius: 999px; letter-spacing: 0; white-space: nowrap; }
.x-activity-panel__body { display: flex; align-items: center; gap: .75rem; min-width: 0; padding: .55rem 0; }
.x-activity-panel__sigil { display: grid; place-items: center; width: 3.2rem; aspect-ratio: 1; flex: 0 0 auto; border: 1px solid var(--x-activity-line); border-radius: .82rem; background: color-mix(in srgb, var(--x-activity-line) 8%, transparent); }
.x-activity-panel__copy { display: grid; gap: .28rem; min-width: 0; }
.x-activity-panel__copy strong { color: var(--x-activity-ink); font-family: var(--font-game, 'PingFang SC', sans-serif); font-size: 1.05rem; font-weight: 600; letter-spacing: .08em; }
.x-activity-panel__copy small { display: -webkit-box; overflow: hidden; color: color-mix(in srgb, var(--x-activity-ink) 76%, transparent); font-size: .7rem; line-height: 1.35; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.x-activity-panel__footer { align-self: end; padding-top: .52rem; border-top: 1px solid color-mix(in srgb, var(--x-activity-line) 52%, transparent); }
.x-activity-panel__reward { color: var(--x-activity-ink); }
.x-activity-panel__action { display: inline-flex; align-items: center; gap: .16rem; color: var(--x-activity-ink); font-size: .72rem; }
.x-activity-panel--jade { --x-activity-line: rgba(84, 150, 133, .52); --x-activity-ink: #477f72; background: linear-gradient(135deg, rgba(244, 252, 247, .95), rgba(219, 239, 227, .8)); }
.x-activity-panel--rose { --x-activity-line: rgba(179, 91, 108, .48); --x-activity-ink: #9e5c6a; background: linear-gradient(135deg, rgba(255, 248, 249, .95), rgba(245, 222, 226, .82)); }
.x-activity-panel--stone { --x-activity-line: rgba(89, 128, 139, .48); --x-activity-ink: #5d7c85; background: linear-gradient(135deg, rgba(248, 252, 252, .95), rgba(221, 233, 235, .84)); }
</style>
