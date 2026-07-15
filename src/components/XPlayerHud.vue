<template>
  <section class="x-player-hud" :style="hudStyle">
    <div class="x-player-hud__identity">
      <div class="x-player-hud__avatar">
        <slot name="avatar"><XIcon icon="cultivation" size="1.45rem" /></slot>
      </div>
      <div class="x-player-hud__name">
        <strong>{{ playerName }}</strong>
        <span>{{ realm }}<b v-if="level !== undefined">Lv.{{ level }}</b></span>
      </div>
    </div>
    <div class="x-player-hud__resources">
      <div v-for="item in items" :key="item.label" class="x-player-hud__resource" :class="`x-player-hud__resource--${item.tone || 'jade'}`">
        <XIcon :icon="item.icon || 'spirit-stone'" size="1.15rem" />
        <span><small>{{ item.label }}</small><strong>{{ item.value }}<em v-if="item.suffix">{{ item.suffix }}</em></strong></span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import XIcon from './XIcon.vue'
import type { XResourceItem } from '../types'

const props = withDefaults(defineProps<{
  playerName: string
  realm?: string
  level?: string | number
  items: XResourceItem[]
}>(), {
  realm: ''
})

const hudStyle = computed(() => ({ '--x-player-resource-count': `${Math.max(1, props.items.length)}` }))
</script>

<style scoped>
.x-player-hud {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: stretch;
  overflow: hidden;
  border: 1px solid rgba(101, 152, 145, .34);
  border-radius: 1rem;
  background: rgba(250, 253, 249, .78);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .72);
  container-type: inline-size;
}

.x-player-hud::before { content: ''; position: absolute; inset: .28rem; border: 1px solid rgba(111, 170, 157, .2); border-radius: .74rem; pointer-events: none; }
.x-player-hud__identity, .x-player-hud__resources { position: relative; z-index: 1; }
.x-player-hud__identity { display: flex; align-items: center; gap: .58rem; min-width: 11.5rem; padding: .62rem .85rem; border-right: 1px solid rgba(101, 152, 145, .25); }
.x-player-hud__avatar { position: relative; z-index: 2; display: grid; place-items: center; width: 3.3rem; height: 3.3rem; flex: 0 0 auto; color: #4d887a; }
.x-player-hud__name { display: grid; gap: .16rem; min-width: 0; }
.x-player-hud__name strong { overflow: hidden; color: #376a63; font-size: .9rem; font-weight: 650; line-height: 1.1; text-overflow: ellipsis; white-space: nowrap; }
.x-player-hud__name span { display: flex; gap: .36rem; color: rgba(61, 105, 98, .72); font-size: .62rem; white-space: nowrap; }
.x-player-hud__name b { color: #a3752b; font-weight: 600; }
.x-player-hud__resources { display: grid; grid-template-columns: repeat(var(--x-player-resource-count, 3), minmax(0, 1fr)); min-width: 0; gap: .32rem; padding: .36rem; }
.x-player-hud__resource { position: relative; display: flex; align-items: center; gap: .42rem; min-width: 0; padding: .48rem .6rem; border: 1px solid rgba(101, 152, 145, .28); border-radius: .64rem; color: #4d887a; }
.x-player-hud__resource > span { display: grid; gap: .12rem; min-width: 0; }
.x-player-hud__resource small { overflow: hidden; color: rgba(61, 105, 98, .68); font-size: .6rem; line-height: 1; text-overflow: ellipsis; white-space: nowrap; }
.x-player-hud__resource strong { overflow: hidden; color: #376a63; font-size: .86rem; line-height: 1.1; text-overflow: ellipsis; white-space: nowrap; }
.x-player-hud__resource em { margin-left: .14rem; color: #a3752b; font-size: .63rem; font-style: normal; }
.x-player-hud__resource--gold { color: #ae7a27; }.x-player-hud__resource--gold strong { color: #916725; }.x-player-hud__resource--rose { color: #a55e6c; }.x-player-hud__resource--rose strong { color: #975968; }.x-player-hud__resource--stone { color: #627f87; }.x-player-hud__resource--stone strong { color: #58737b; }

@media (max-width: 34rem) {
  .x-player-hud { grid-template-columns: 1fr; }
  .x-player-hud__identity { min-width: 0; border-right: 0; border-bottom: 1px solid rgba(101, 152, 145, .25); }
}
@media (max-width: 22rem) {
  .x-player-hud__resources { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .x-player-hud__resource:nth-child(odd) { border-left: 1px solid rgba(101, 152, 145, .28); }
  .x-player-hud__resource:nth-child(n + 3) { border-top: 1px solid rgba(101, 152, 145, .2); }
}
</style>
