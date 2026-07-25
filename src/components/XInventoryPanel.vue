<template>
  <section class="x-inventory-panel" :aria-label="title">
    <header class="x-inventory-panel__header">
      <div>
        <span class="x-inventory-panel__eyebrow">{{ eyebrow }}</span>
        <h3>{{ title }}</h3>
      </div>
      <span class="x-inventory-panel__capacity">{{ items.length }}/{{ maxSlots }}</span>
    </header>

    <nav class="x-inventory-panel__filters" aria-label="物品分类">
      <button
        v-for="filter in filterOptions"
        :key="filter.id"
        type="button"
        :class="{ active: activeCategory === filter.id }"
        @click="activeCategory = filter.id"
      >
        {{ filter.label }}
        <small>{{ filter.count }}</small>
      </button>
    </nav>

    <div class="x-inventory-panel__layout">
      <div class="x-inventory-panel__grid">
        <button
          v-for="item in filteredItems"
          :key="item.id"
          class="x-inventory-panel__item"
          :class="[`x-inventory-panel__item--${item.quality}`, { selected: selectedItem?.id === item.id }]"
          type="button"
          @click="selectItem(item)"
        >
          <XItemArt :icon-src="item.iconSrc" :icon-sheet="item.iconSheet" :icon-frame="item.iconFrame" :placeholder-glyph="item.placeholderGlyph" :alt="item.name" :tone="qualityTone(item.quality)" />
          <span class="x-inventory-panel__item-name">{{ item.name }}</span>
          <small v-if="item.quantity && item.quantity > 1">x{{ item.quantity }}</small>
        </button>
        <span v-for="index in visibleEmptySlots" :key="`empty-${index}`" class="x-inventory-panel__empty">空位</span>
      </div>

      <aside v-if="selectedItem" class="x-inventory-panel__detail">
        <div class="x-inventory-panel__detail-head">
          <XItemArt :icon-src="selectedItem.iconSrc" :icon-sheet="selectedItem.iconSheet" :icon-frame="selectedItem.iconFrame" :placeholder-glyph="selectedItem.placeholderGlyph" :alt="selectedItem.name" :tone="qualityTone(selectedItem.quality)" size="4.4rem" />
          <div>
            <span class="x-inventory-panel__quality">{{ qualityLabel(selectedItem.quality) }}</span>
            <h4>{{ selectedItem.name }}</h4>
            <small v-if="selectedItem.level">法器等级 · {{ selectedItem.level }}</small>
          </div>
        </div>
        <p>{{ selectedItem.description || '尚无物品铭文。' }}</p>
        <div v-if="selectedItem.stats" class="x-inventory-panel__stats">
          <span v-for="(value, label) in selectedItem.stats" :key="label"><em>{{ label }}</em><b>{{ value }}</b></span>
        </div>
        <div class="x-inventory-panel__actions">
          <button v-if="canEquip(selectedItem)" type="button" @click="emit('equip', selectedItem)">装备</button>
          <button v-if="canUse(selectedItem)" type="button" @click="emit('use', selectedItem)">使用</button>
          <button class="quiet" type="button" @click="selectedItem = null">收起</button>
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import XItemArt from './XItemArt.vue'
import type { XItem, XItemCategory, XItemQuality, XTone } from '../types'

const props = withDefaults(defineProps<{
  items: XItem[]
  maxSlots?: number
  title?: string
  eyebrow?: string
}>(), { maxSlots: 24, title: '背包', eyebrow: '随身洞天' })

const emit = defineEmits<{
  select: [item: XItem]
  equip: [item: XItem]
  use: [item: XItem]
}>()

const activeCategory = ref<'all' | XItemCategory>('all')
const selectedItem = ref<XItem | null>(null)
const categoryLabels: Record<XItemCategory, string> = { weapon: '武器', armor: '防具', accessory: '饰品', pill: '丹药', herb: '药草', material: '材料' }

const filterOptions = computed<Array<{ id: 'all' | XItemCategory; label: string; count: number }>>(() => [
  { id: 'all', label: '全部', count: props.items.length },
  ...(Object.keys(categoryLabels) as XItemCategory[]).map(id => ({
    id,
    label: categoryLabels[id],
    count: props.items.filter(item => item.category === id).length
  }))
])
const filteredItems = computed(() => activeCategory.value === 'all' ? props.items : props.items.filter(item => item.category === activeCategory.value))
const visibleEmptySlots = computed(() => Math.min(6, Math.max(0, props.maxSlots - props.items.length)))

function selectItem(item: XItem) { selectedItem.value = item; emit('select', item) }
function canEquip(item: XItem) { return ['weapon', 'armor', 'accessory'].includes(item.category) }
function canUse(item: XItem) { return ['pill', 'herb'].includes(item.category) }
function qualityLabel(quality: XItemQuality) { return ({ common: '凡品', fine: '灵品', rare: '玄品', epic: '仙品', legendary: '神品' })[quality] }
function qualityTone(quality: XItemQuality): XTone { return quality === 'legendary' || quality === 'epic' ? 'gold' : quality === 'rare' ? 'stone' : quality === 'fine' ? 'jade' : 'stone' }
</script>

<style scoped>
.x-inventory-panel { display: grid; gap: .78rem; padding: 1rem; border: 1px solid rgba(104, 160, 146, .3); border-radius: 1.25rem; background: linear-gradient(145deg, rgba(246, 252, 247, .96), rgba(224, 240, 229, .92)); color: #315d59; }
.x-inventory-panel__header { display: flex; align-items: end; justify-content: space-between; gap: 1rem; padding: .1rem .1rem .72rem; border-bottom: 1px solid rgba(104, 160, 146, .2); }
.x-inventory-panel__eyebrow { color: rgba(52, 103, 94, .6); font-size: .62rem; letter-spacing: .14em; }
.x-inventory-panel h3 { margin: .1rem 0 0; color: #315d59; font-family: var(--font-game, serif); font-size: 1.26rem; letter-spacing: .08em; }
.x-inventory-panel__capacity { color: #8a652a; font-size: .72rem; }
.x-inventory-panel__filters { display: flex; flex-wrap: wrap; gap: .35rem; }
.x-inventory-panel__filters button { padding: .3rem .52rem; border: 1px solid rgba(105, 157, 146, .22); border-radius: 999px; background: rgba(255, 255, 250, .54); color: rgba(50, 93, 88, .74); font-family: inherit; font-size: .66rem; cursor: pointer; }
.x-inventory-panel__filters button.active { border-color: rgba(188, 141, 58, .46); background: rgba(255, 248, 224, .86); color: #8c6427; }
.x-inventory-panel__filters small { margin-left: .2rem; opacity: .65; }
.x-inventory-panel__layout { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(14rem, .65fr); gap: .8rem; align-items: start; }
.x-inventory-panel__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(5rem, 1fr)); gap: .45rem; }
.x-inventory-panel__item, .x-inventory-panel__empty { position: relative; display: grid; justify-items: center; align-content: center; gap: .3rem; min-height: 6.2rem; padding: .35rem .25rem; border: 1px solid rgba(105, 157, 146, .2); border-radius: .82rem; background: rgba(255, 255, 250, .66); color: #315d59; font-family: inherit; cursor: pointer; }
.x-inventory-panel__item:hover, .x-inventory-panel__item.selected { border-color: rgba(188, 141, 58, .56); background: rgba(255, 249, 230, .9); transform: translateY(-1px); }
.x-inventory-panel__item-name { max-width: 100%; overflow: hidden; font-size: .64rem; text-overflow: ellipsis; white-space: nowrap; }
.x-inventory-panel__item > small { position: absolute; right: .34rem; bottom: .28rem; color: rgba(51, 93, 88, .68); font-size: .58rem; }
.x-inventory-panel__empty { border-style: dashed; color: rgba(69, 107, 99, .4); font-size: .58rem; }
.x-inventory-panel__detail { display: grid; gap: .58rem; min-width: 0; padding: .72rem; border: 1px solid rgba(188, 141, 58, .3); border-radius: .95rem; background: rgba(255, 250, 235, .72); }
.x-inventory-panel__detail-head { display: flex; align-items: center; gap: .62rem; }
.x-inventory-panel__detail h4 { margin: .08rem 0; color: #7f5b25; font-family: var(--font-game, serif); font-size: .96rem; }
.x-inventory-panel__quality { color: rgba(132, 96, 37, .66); font-size: .58rem; }
.x-inventory-panel__detail-head small, .x-inventory-panel__detail p { color: rgba(68, 96, 91, .68); font-size: .64rem; line-height: 1.55; }
.x-inventory-panel__detail p { margin: 0; }
.x-inventory-panel__stats { display: grid; gap: .25rem; padding-top: .42rem; border-top: 1px solid rgba(188, 141, 58, .22); }
.x-inventory-panel__stats span { display: flex; justify-content: space-between; gap: .5rem; color: rgba(68, 96, 91, .7); font-size: .62rem; }
.x-inventory-panel__stats em { font-style: normal; }
.x-inventory-panel__stats b { color: #4d8d7c; }
.x-inventory-panel__actions { display: flex; gap: .35rem; }
.x-inventory-panel__actions button { flex: 1; min-height: 1.9rem; border: 1px solid rgba(188, 141, 58, .42); border-radius: .62rem; background: rgba(255, 248, 221, .9); color: #8a6225; font-family: inherit; font-size: .65rem; cursor: pointer; }
.x-inventory-panel__actions button.quiet { border-color: rgba(104, 160, 146, .24); background: rgba(235, 247, 240, .72); color: #4e7c72; }
@media (max-width: 44rem) { .x-inventory-panel__layout { grid-template-columns: 1fr; } .x-inventory-panel__detail { grid-row: 1; } }
</style>
