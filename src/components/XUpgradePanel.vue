<template>
  <section class="x-upgrade-panel" :aria-label="title">
    <header class="x-upgrade-panel__header">
      <div><span class="x-upgrade-panel__eyebrow">{{ eyebrow }}</span><h3>{{ title }}</h3></div>
      <span class="x-upgrade-panel__level">Lv.{{ item?.level || 1 }} <i>→</i> {{ item ? `Lv.${(item.level || 1) + 1}` : '待选择' }}</span>
    </header>

    <div v-if="item" class="x-upgrade-panel__body">
      <div class="x-upgrade-panel__item">
        <XItemArt :icon-src="item.iconSrc" :icon-sheet="item.iconSheet" :icon-frame="item.iconFrame" :placeholder-glyph="item.placeholderGlyph" :alt="item.name" :tone="item.quality === 'epic' || item.quality === 'legendary' ? 'gold' : 'jade'" size="5.2rem" />
        <strong>{{ item.name }}</strong>
        <span>{{ item.description || '法器已入炼器台。' }}</span>
      </div>
      <div class="x-upgrade-panel__compare">
        <div class="x-upgrade-panel__section-title"><span>属性提升</span><small>本次升级预览</small></div>
        <div v-for="row in statRows" :key="row.label" class="x-upgrade-panel__stat-row"><span>{{ row.label }}</span><strong>{{ row.current }}</strong><i>→</i><b>{{ row.next }}</b></div>
        <div class="x-upgrade-panel__section-title"><span>炼器材料</span><small>{{ successRate }}% 成功率</small></div>
        <div class="x-upgrade-panel__materials">
          <div v-for="material in materials" :key="material.id" class="x-upgrade-panel__material" :class="{ lacking: material.owned < material.required }">
            <XItemArt :icon-src="material.iconSrc" :icon-sheet="material.iconSheet" :icon-frame="material.iconFrame" :placeholder-glyph="material.placeholderGlyph" :alt="material.label" :tone="material.tone || 'jade'" size="2.15rem" />
            <span>{{ material.label }}<small>{{ material.owned }}/{{ material.required }}</small></span>
          </div>
        </div>
        <button class="x-upgrade-panel__action" type="button" :disabled="!canUpgrade || state === 'upgrading'" @click="emit('upgrade', item)">{{ actionLabel }}</button>
      </div>
    </div>
    <div v-else class="x-upgrade-panel__empty">从装备槽或背包选择一件法器，查看升级所需材料与属性变化。</div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import XItemArt from './XItemArt.vue'
import type { XItem, XUpgradeMaterial } from '../types'

const props = withDefaults(defineProps<{
  item?: XItem
  materials?: XUpgradeMaterial[]
  successRate?: number
  state?: 'ready' | 'upgrading' | 'blocked'
  title?: string
  eyebrow?: string
  actionLabel?: string
}>(), { materials: () => [], successRate: 72, state: 'ready', title: '法器升级', eyebrow: '炼器台', actionLabel: '消耗材料升级' })

const emit = defineEmits<{ upgrade: [item: XItem] }>()
const statRows = computed(() => Object.entries(props.item?.stats || {}).slice(0, 4).map(([label, current]) => ({ label, current, next: typeof current === 'number' ? current + Math.max(1, Math.round(current * .12)) : `${current} +` })))
const canUpgrade = computed(() => Boolean(props.item) && props.materials.every(material => material.owned >= material.required))
</script>

<style scoped>
.x-upgrade-panel { display: grid; gap: .8rem; padding: 1rem; border: 1px solid rgba(190, 145, 57, .34); border-radius: 1.25rem; background: linear-gradient(145deg, rgba(255, 251, 238, .96), rgba(239, 231, 205, .88)); color: #315d59; }
.x-upgrade-panel__header { display: flex; align-items: end; justify-content: space-between; gap: .8rem; padding-bottom: .68rem; border-bottom: 1px solid rgba(190, 145, 57, .22); }
.x-upgrade-panel__eyebrow { color: rgba(123, 91, 38, .62); font-size: .61rem; letter-spacing: .14em; }
.x-upgrade-panel h3 { margin: .1rem 0 0; color: #815f28; font-family: var(--font-game, serif); font-size: 1.2rem; letter-spacing: .08em; }
.x-upgrade-panel__level { color: #9a6e27; font-size: .72rem; white-space: nowrap; }
.x-upgrade-panel__level i { margin: 0 .2rem; color: rgba(126, 168, 148, .86); font-style: normal; }
.x-upgrade-panel__body { display: grid; grid-template-columns: minmax(8rem, .55fr) minmax(14rem, 1.45fr); gap: .8rem; }
.x-upgrade-panel__item { display: grid; align-content: start; justify-items: center; gap: .42rem; padding: .62rem; border: 1px solid rgba(190, 145, 57, .22); border-radius: .9rem; background: rgba(255, 252, 241, .6); text-align: center; }
.x-upgrade-panel__item strong { color: #805e28; font-size: .72rem; }
.x-upgrade-panel__item span { color: rgba(68, 96, 91, .62); font-size: .59rem; line-height: 1.5; }
.x-upgrade-panel__compare { display: grid; gap: .42rem; min-width: 0; }
.x-upgrade-panel__section-title { display: flex; align-items: baseline; justify-content: space-between; padding-bottom: .2rem; border-bottom: 1px solid rgba(105, 157, 146, .16); color: #557970; font-size: .65rem; }
.x-upgrade-panel__section-title small { color: rgba(68, 96, 91, .56); font-size: .56rem; }
.x-upgrade-panel__stat-row { display: grid; grid-template-columns: 1fr auto auto auto; gap: .36rem; align-items: center; color: rgba(68, 96, 91, .7); font-size: .62rem; }
.x-upgrade-panel__stat-row strong { color: #62736b; font-weight: 500; }
.x-upgrade-panel__stat-row i { color: #bf9341; font-style: normal; }
.x-upgrade-panel__stat-row b { color: #4a967e; }
.x-upgrade-panel__materials { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .36rem; }
.x-upgrade-panel__material { display: flex; align-items: center; gap: .3rem; min-width: 0; padding: .28rem; border: 1px solid rgba(105, 157, 146, .18); border-radius: .6rem; background: rgba(255, 255, 250, .56); }
.x-upgrade-panel__material span { display: grid; min-width: 0; color: #557970; font-size: .57rem; }
.x-upgrade-panel__material small { color: #4b967d; font-size: .54rem; }
.x-upgrade-panel__material.lacking { border-color: rgba(177, 94, 111, .3); background: rgba(255, 242, 244, .58); }
.x-upgrade-panel__material.lacking small { color: #a15c6b; }
.x-upgrade-panel__action { min-height: 2.25rem; margin-top: .16rem; border: 1px solid rgba(190, 145, 57, .46); border-radius: .74rem; background: linear-gradient(180deg, rgba(255, 248, 222, .98), rgba(245, 226, 178, .92)); color: #835d24; font-family: inherit; font-size: .68rem; cursor: pointer; }
.x-upgrade-panel__action:disabled { opacity: .46; cursor: not-allowed; }
.x-upgrade-panel__empty { padding: 2rem 1rem; border: 1px dashed rgba(105, 157, 146, .28); border-radius: .88rem; color: rgba(68, 96, 91, .62); font-size: .68rem; line-height: 1.6; text-align: center; }
@media (max-width: 38rem) { .x-upgrade-panel__body { grid-template-columns: 1fr; } .x-upgrade-panel__item { grid-template-columns: auto 1fr; justify-items: start; text-align: left; } .x-upgrade-panel__item span { grid-column: 2; } }
</style>
