<template>
  <article
    class="x-cultivation-panel"
    :class="`x-cultivation-panel--${tone}`"
    :aria-label="`${title} ${progressValue}%`"
  >
    <header class="x-cultivation-panel__header">
      <div>
        <span class="x-cultivation-panel__eyebrow">{{ eyebrow }}</span>
        <h3>{{ title }}</h3>
      </div>
      <span v-if="realm" class="x-cultivation-panel__realm">{{ realm }}</span>
    </header>

    <div class="x-cultivation-panel__body">
      <aside class="x-cultivation-panel__summary">
        <span class="x-cultivation-panel__summary-icon"><XIcon icon="cultivation" size="1.6rem" /></span>
        <span class="x-cultivation-panel__label">当前修为</span>
        <strong>{{ current }}<small>/{{ max }}</small></strong>
        <span class="x-cultivation-panel__divider" aria-hidden="true"></span>
        <span class="x-cultivation-panel__summary-row"><span>修炼效率</span><b>{{ efficiency }}</b></span>
        <span class="x-cultivation-panel__summary-row"><span>下次突破</span><b>{{ nextBreakthrough }}</b></span>
      </aside>

      <div class="x-cultivation-panel__ring-wrap">
        <svg
          class="x-cultivation-panel__ring"
          viewBox="0 0 240 220"
          role="img"
          :aria-label="`修炼进度 ${progressValue}%`"
        >
          <defs>
            <linearGradient :id="gradientId" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="var(--x-cultivation-start)" />
              <stop offset="100%" stop-color="var(--x-cultivation-end)" />
            </linearGradient>
          </defs>
          <circle class="x-cultivation-panel__ring-track" cx="120" cy="100" r="78" pathLength="100" />
          <circle
            class="x-cultivation-panel__ring-progress"
            cx="120"
            cy="100"
            r="78"
            pathLength="100"
            :stroke="`url(#${gradientId})`"
            :style="progressStyle"
          />
        </svg>
        <div class="x-cultivation-panel__ring-core">
          <div class="x-cultivation-panel__figure-slot">
            <slot name="figure">
              <svg class="x-cultivation-panel__figure" viewBox="0 0 120 92" aria-hidden="true">
                <path d="M8 69 24 51l10 11 17-24 18 24 12-13 31 20" />
                <path d="M16 74c14-4 28-5 44-2s29 2 44-2" />
                <path d="M17 77c10-9 22-14 43-14s33 5 43 14" />
                <path d="M31 77c7-6 12-10 29-10s22 4 29 10" />
                <circle cx="60" cy="26" r="7" />
                <path d="M47 46c4-7 9-10 13-10s9 3 13 10l7 17H40l7-17Z" />
                <path d="M51 47c-7 5-12 11-14 18M69 47c7 5 12 11 14 18" />
                <path d="M45 63c4 5 9 8 15 8s11-3 15-8" />
                <path d="M25 55c5-10 12-16 20-19M95 55c-5-10-12-16-20-19" />
              </svg>
            </slot>
          </div>
          <span>{{ progressLabel }}</span>
          <strong>{{ progressValue }}<small>%</small></strong>
        </div>
        <span v-if="timer" class="x-cultivation-panel__ring-timer">{{ timer }}</span>
      </div>

      <div class="x-cultivation-panel__details">
        <div
          v-for="metric in metrics"
          :key="metric.label"
          class="x-cultivation-panel__metric"
          :class="`x-cultivation-panel__metric--${metric.tone || 'jade'}`"
        >
          <span class="x-cultivation-panel__metric-icon"><XIcon :icon="metric.icon || 'spark'" size="1rem" /></span>
          <span class="x-cultivation-panel__metric-copy"><small>{{ metric.label }}</small><strong>{{ metric.value }}</strong></span>
        </div>

        <slot name="action">
          <button class="x-cultivation-panel__action" type="button" @click="emit('action')">
            {{ actionLabel }}
            <XIcon icon="chevron-right" size=".88rem" />
          </button>
        </slot>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import XIcon from './XIcon.vue'
import type { XCultivationMetric, XTone } from '../types'

const props = withDefaults(defineProps<{
  eyebrow?: string
  title?: string
  realm?: string
  current: string | number
  max: string | number
  progress: number
  progressLabel?: string
  timer?: string
  efficiency?: string
  nextBreakthrough?: string
  metrics?: XCultivationMetric[]
  actionLabel?: string
  tone?: XTone
}>(), {
  eyebrow: '修炼状态',
  title: '修炼',
  realm: '',
  progressLabel: '练气六层',
  timer: '',
  efficiency: '36/5秒',
  nextBreakthrough: '筑基期',
  metrics: () => [],
  actionLabel: '进入修炼',
  tone: 'jade'
})

const emit = defineEmits<{ action: [] }>()
const gradientId = `x-cultivation-gradient-${Math.random().toString(36).slice(2, 9)}`

const progressValue = computed(() => Math.min(100, Math.max(0, Math.round(props.progress))))
const progressStyle = computed(() => ({ '--x-cultivation-progress-length': `${progressValue.value * 0.75}` }))
</script>

<style scoped>
.x-cultivation-panel {
  --x-cultivation-line: rgba(93, 151, 139, .34);
  --x-cultivation-ink: #376b64;
  --x-cultivation-soft: rgba(232, 247, 239, .58);
  --x-cultivation-surface: linear-gradient(145deg, rgba(238, 248, 241, .96), rgba(220, 239, 228, .94));
  --x-cultivation-start: #4d9b88;
  --x-cultivation-end: #d0a048;
  position: relative;
  overflow: hidden;
  padding: 1rem 1.1rem 1.05rem;
  border: 1px solid var(--x-cultivation-line);
  border-radius: 1.35rem;
  background: var(--x-cultivation-surface);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .76);
  color: var(--x-cultivation-ink);
}

.x-cultivation-panel::before {
  content: '';
  position: absolute;
  inset: .32rem;
  border: 1px solid color-mix(in srgb, var(--x-cultivation-line) 58%, transparent);
  border-radius: 1.05rem;
  pointer-events: none;
}

.x-cultivation-panel--gold { --x-cultivation-line: rgba(190, 145, 57, .42); --x-cultivation-ink: #8d6427; --x-cultivation-soft: rgba(255, 248, 225, .7); --x-cultivation-surface: rgba(249, 242, 220, .88); --x-cultivation-start: #c18c32; --x-cultivation-end: #e3c77a; }
.x-cultivation-panel--rose { --x-cultivation-line: rgba(177, 94, 111, .36); --x-cultivation-ink: #995a68; --x-cultivation-soft: rgba(255, 241, 244, .66); --x-cultivation-surface: rgba(250, 232, 236, .88); --x-cultivation-start: #ad6171; --x-cultivation-end: #e4a4aa; }
.x-cultivation-panel--stone { --x-cultivation-line: rgba(95, 133, 142, .36); --x-cultivation-ink: #5d7c85; --x-cultivation-soft: rgba(239, 248, 249, .66); --x-cultivation-surface: rgba(232, 242, 244, .9); --x-cultivation-start: #6a9299; --x-cultivation-end: #aec8c8; }

.x-cultivation-panel__header,
.x-cultivation-panel__body { position: relative; z-index: 1; }
.x-cultivation-panel__header { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; padding: .25rem .2rem .85rem; border-bottom: 1px solid color-mix(in srgb, var(--x-cultivation-line) 60%, transparent); }
.x-cultivation-panel__eyebrow { display: block; color: color-mix(in srgb, var(--x-cultivation-ink) 60%, transparent); font-size: .62rem; letter-spacing: .14em; }
.x-cultivation-panel h3 { margin-top: .16rem; color: var(--x-cultivation-ink); font-family: var(--font-game, 'PingFang SC', sans-serif); font-size: 1.35rem; font-weight: 600; letter-spacing: .08em; }
.x-cultivation-panel__realm { padding: .22rem .5rem; border: 1px solid var(--x-cultivation-line); border-radius: 999px; color: color-mix(in srgb, var(--x-cultivation-ink) 78%, transparent); font-size: .68rem; white-space: nowrap; }

.x-cultivation-panel__body { display: grid; grid-template-columns: minmax(9rem, .78fr) minmax(15rem, 1.25fr) minmax(12rem, .92fr); align-items: center; gap: 1rem; padding-top: .8rem; }
.x-cultivation-panel__summary { display: grid; justify-items: start; gap: .32rem; min-width: 0; padding: .38rem .5rem; }
.x-cultivation-panel__summary-icon { display: grid; place-items: center; width: 2.15rem; height: 2.15rem; margin-bottom: .12rem; border: 1px solid var(--x-cultivation-line); border-radius: 50%; background: var(--x-cultivation-soft); color: var(--x-cultivation-start); }
.x-cultivation-panel__label { color: color-mix(in srgb, var(--x-cultivation-ink) 64%, transparent); font-size: .68rem; }
.x-cultivation-panel__summary > strong { color: var(--x-cultivation-ink); font-size: 1.22rem; line-height: 1.05; white-space: nowrap; }
.x-cultivation-panel__summary > strong small { margin-left: .12rem; color: color-mix(in srgb, var(--x-cultivation-ink) 54%, transparent); font-size: .7rem; font-weight: 500; }
.x-cultivation-panel__divider { width: 100%; margin: .3rem 0 .18rem; border-top: 1px solid color-mix(in srgb, var(--x-cultivation-line) 62%, transparent); }
.x-cultivation-panel__summary-row { display: flex; justify-content: space-between; gap: .6rem; width: 100%; color: color-mix(in srgb, var(--x-cultivation-ink) 64%, transparent); font-size: .66rem; }
.x-cultivation-panel__summary-row b { color: var(--x-cultivation-ink); font-weight: 600; white-space: nowrap; }

.x-cultivation-panel__ring-wrap { position: relative; display: grid; place-items: center; min-width: 0; min-height: 15.2rem; padding-bottom: 1.1rem; }
.x-cultivation-panel__ring { display: block; width: min(100%, 18rem); overflow: visible; }
.x-cultivation-panel__ring-track,
.x-cultivation-panel__ring-progress { fill: none; transform: rotate(135deg); transform-origin: 120px 100px; stroke-linecap: round; }
.x-cultivation-panel__ring-track { stroke: color-mix(in srgb, var(--x-cultivation-line) 52%, transparent); stroke-width: 8; stroke-dasharray: 75 25; }
.x-cultivation-panel__ring-progress { stroke-width: 8; stroke-dasharray: var(--x-cultivation-progress-length) 100; stroke-dashoffset: 0; transition: stroke-dasharray .9s cubic-bezier(.22, .61, .36, 1); filter: drop-shadow(0 0 .12rem color-mix(in srgb, var(--x-cultivation-start) 18%, transparent)); }
.x-cultivation-panel__ring-core { position: absolute; top: 46%; left: 50%; display: grid; justify-items: center; gap: .08rem; width: 9rem; transform: translate(-50%, -50%); text-align: center; }
.x-cultivation-panel__figure-slot { position: absolute; z-index: 0; top: 50%; left: 50%; display: grid; place-items: center; width: 12rem; height: 8rem; transform: translate(-50%, -53%); color: color-mix(in srgb, var(--x-cultivation-start) 26%, transparent); opacity: .85; pointer-events: none; }
.x-cultivation-panel__figure-slot :deep(img),
.x-cultivation-panel__figure-slot :deep(svg) { display: block; width: 100%; height: 100%; object-fit: contain; }
.x-cultivation-panel__figure-slot :deep(img) { opacity: .5; }
.x-cultivation-panel__figure path,
.x-cultivation-panel__figure circle { fill: none; stroke: currentColor; stroke-width: 1.1; stroke-linecap: round; stroke-linejoin: round; }
.x-cultivation-panel__ring-core span { position: relative; z-index: 1; margin-top: 1.8rem; color: color-mix(in srgb, var(--x-cultivation-ink) 82%, transparent); font-size: .78rem; }
.x-cultivation-panel__ring-core strong { position: relative; z-index: 1; color: var(--x-cultivation-ink); font-size: 2.35rem; font-weight: 500; line-height: .98; text-shadow: 0 1px 0 rgba(255, 255, 255, .65); }
.x-cultivation-panel__ring-core strong small { margin-left: .08rem; font-size: .92rem; }
.x-cultivation-panel__ring-timer { position: absolute; top: 70.5%; left: 50%; padding: .18rem .55rem; border: 1px solid color-mix(in srgb, var(--x-cultivation-line) 76%, transparent); border-radius: 999px; background: color-mix(in srgb, var(--x-cultivation-soft) 76%, transparent); color: color-mix(in srgb, var(--x-cultivation-ink) 70%, transparent); font-size: .66rem; letter-spacing: .04em; transform: translate(-50%, -50%); white-space: nowrap; }

.x-cultivation-panel__details { display: grid; gap: .42rem; min-width: 0; }
.x-cultivation-panel__metric { display: flex; align-items: center; gap: .45rem; min-width: 0; padding: .34rem .42rem; border-bottom: 1px solid color-mix(in srgb, var(--x-cultivation-line) 48%, transparent); }
.x-cultivation-panel__metric-icon { display: grid; place-items: center; width: 1.65rem; height: 1.65rem; flex: 0 0 auto; border: 1px solid var(--x-cultivation-line); border-radius: 50%; color: var(--x-cultivation-start); }
.x-cultivation-panel__metric-copy { display: flex; align-items: baseline; justify-content: space-between; gap: .5rem; min-width: 0; width: 100%; }
.x-cultivation-panel__metric-copy small { overflow: hidden; color: color-mix(in srgb, var(--x-cultivation-ink) 64%, transparent); font-size: .66rem; text-overflow: ellipsis; white-space: nowrap; }
.x-cultivation-panel__metric-copy strong { overflow: hidden; color: var(--x-cultivation-ink); font-size: .74rem; font-weight: 600; text-align: right; text-overflow: ellipsis; white-space: nowrap; }
.x-cultivation-panel__metric--gold .x-cultivation-panel__metric-icon { color: #ad7925; border-color: rgba(188, 142, 51, .42); }
.x-cultivation-panel__metric--rose .x-cultivation-panel__metric-icon { color: #a15c6b; border-color: rgba(177, 94, 111, .36); }
.x-cultivation-panel__metric--stone .x-cultivation-panel__metric-icon { color: #607f87; border-color: rgba(95, 133, 142, .36); }
.x-cultivation-panel__action { display: inline-flex; align-items: center; justify-content: center; gap: .3rem; min-height: 2.35rem; margin-top: .32rem; border: 1px solid var(--x-cultivation-line); border-radius: .82rem; background: var(--x-cultivation-soft); color: var(--x-cultivation-ink); font-family: inherit; font-size: .76rem; cursor: pointer; transition: background .15s ease, transform .15s ease, border-color .15s ease; }
.x-cultivation-panel__action:hover { border-color: color-mix(in srgb, var(--x-cultivation-ink) 68%, transparent); background: color-mix(in srgb, var(--x-cultivation-soft) 76%, white); }
.x-cultivation-panel__action:active { transform: translateY(1px); }
.x-cultivation-panel__action:focus-visible { outline: 2px solid color-mix(in srgb, var(--x-cultivation-end) 72%, transparent); outline-offset: 2px; }

@media (max-width: 52rem) {
  .x-cultivation-panel__body { grid-template-columns: minmax(9rem, .8fr) minmax(14rem, 1.2fr); }
  .x-cultivation-panel__details { grid-column: 1 / -1; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .x-cultivation-panel__action { grid-column: 1 / -1; }
}

@media (max-width: 34rem) {
  .x-cultivation-panel { padding-inline: .78rem; }
  .x-cultivation-panel__header { padding-inline: .12rem; }
  .x-cultivation-panel__body { grid-template-columns: 1fr; gap: .72rem; }
  .x-cultivation-panel__summary { grid-template-columns: auto 1fr; align-items: center; column-gap: .5rem; padding-inline: .25rem; }
  .x-cultivation-panel__summary-icon { grid-row: span 2; margin: 0; }
  .x-cultivation-panel__summary > strong { grid-column: 2; }
  .x-cultivation-panel__divider { grid-column: 1 / -1; }
  .x-cultivation-panel__summary-row { grid-column: 1 / -1; }
  .x-cultivation-panel__ring-wrap { min-height: 13.8rem; }
  .x-cultivation-panel__details { grid-template-columns: 1fr; }
  .x-cultivation-panel__action { grid-column: auto; }
}
</style>
