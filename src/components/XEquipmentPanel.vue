<template>
  <section class="x-equipment-panel" :aria-label="title">
    <header class="x-equipment-panel__header">
      <div class="x-equipment-panel__identity">
        <span v-if="character?.avatarSrc" class="x-equipment-panel__avatar"><img :src="character.avatarSrc" :alt="character.name" /></span>
        <span v-else class="x-equipment-panel__avatar">{{ character?.placeholderGlyph || '修' }}</span>
        <div>
          <span class="x-equipment-panel__eyebrow">{{ eyebrow }}</span>
          <h3>{{ character?.name || title }}</h3>
          <small v-if="character">{{ character.realm }} · {{ character.level ? `Lv.${character.level}` : '' }}</small>
        </div>
      </div>
      <div class="x-equipment-panel__completion"><span>穿戴</span><strong>{{ equippedCount }}/{{ slots.length }}</strong></div>
    </header>

    <div class="x-equipment-panel__body">
      <div class="x-equipment-panel__slots">
        <button
          v-for="slot in slots"
          :key="slot.slot"
          class="x-equipment-panel__slot"
          :class="{ selected: selectedSlot === slot.slot, filled: Boolean(slot.item) }"
          type="button"
          @click="selectSlot(slot.slot)"
        >
          <span class="x-equipment-panel__slot-label">{{ slot.label }}</span>
          <XItemArt v-if="slot.item" :icon-src="slot.item.iconSrc" :icon-sheet="slot.item.iconSheet" :icon-frame="slot.item.iconFrame" :placeholder-glyph="slot.item.placeholderGlyph" :alt="slot.item.name" :tone="qualityTone(slot.item.quality)" />
          <span v-else class="x-equipment-panel__slot-empty">空</span>
          <strong>{{ slot.item?.name || '未装备' }}</strong>
          <small>{{ slot.candidates?.length || 0 }} 件可换</small>
        </button>
      </div>

      <aside class="x-equipment-panel__candidates">
        <div class="x-equipment-panel__aside-head">
          <div><span class="x-equipment-panel__eyebrow">{{ selectedSlotState?.label || '选择槽位' }}</span><h4>替换装备</h4></div>
          <button v-if="selectedSlotState?.item" type="button" @click="emit('unequip', selectedSlotState.slot)">卸下</button>
        </div>
        <button
          v-for="candidate in selectedSlotState?.candidates || []"
          :key="candidate.id"
          class="x-equipment-panel__candidate"
          type="button"
          @click="emit('equip', { item: candidate, slot: selectedSlotState!.slot })"
        >
          <XItemArt :icon-src="candidate.iconSrc" :icon-sheet="candidate.iconSheet" :icon-frame="candidate.iconFrame" :placeholder-glyph="candidate.placeholderGlyph" :alt="candidate.name" :tone="qualityTone(candidate.quality)" size="2.5rem" />
          <span><strong>{{ candidate.name }}</strong><small>{{ candidate.stats ? Object.values(candidate.stats).join(' · ') : '查看法器属性' }}</small></span>
          <XIcon icon="chevron-right" size=".82rem" />
        </button>
        <p v-if="selectedSlot && !selectedSlotState?.candidates?.length">当前没有可替换的同类装备。</p>
        <p v-else-if="!selectedSlot">点击左侧装备槽查看可替换法器。</p>
      </aside>
    </div>

    <div v-if="stats?.length" class="x-equipment-panel__stats">
      <div v-for="stat in stats" :key="stat.key" class="x-equipment-panel__stat">
        <span>{{ stat.label }}</span><strong>{{ stat.value }}</strong><b v-if="stat.bonus">+{{ stat.bonus }}</b>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import XIcon from './XIcon.vue'
import XItemArt from './XItemArt.vue'
import type { XCharacterStat, XEquipmentSlot, XEquipmentSlotState, XItemQuality, XTone } from '../types'

const props = withDefaults(defineProps<{
  slots: XEquipmentSlotState[]
  stats?: XCharacterStat[]
  character?: { name: string; realm?: string; level?: string | number; avatarSrc?: string; placeholderGlyph?: string }
  title?: string
  eyebrow?: string
}>(), { title: '装备', eyebrow: '本命法器' })

const emit = defineEmits<{
  'select-slot': [slot: XEquipmentSlot]
  equip: [payload: { item: import('../types').XItem; slot: XEquipmentSlot }]
  unequip: [slot: XEquipmentSlot]
}>()

const selectedSlot = ref<XEquipmentSlot | null>(null)
const selectedSlotState = computed(() => props.slots.find(slot => slot.slot === selectedSlot.value))
const equippedCount = computed(() => props.slots.filter(slot => slot.item).length)
function selectSlot(slot: XEquipmentSlot) { selectedSlot.value = slot; emit('select-slot', slot) }
function qualityTone(quality: XItemQuality): XTone { return quality === 'legendary' || quality === 'epic' ? 'gold' : quality === 'rare' ? 'stone' : quality === 'fine' ? 'jade' : 'stone' }
</script>

<style scoped>
.x-equipment-panel { display: grid; gap: .8rem; padding: 1rem; border: 1px solid rgba(190, 145, 57, .32); border-radius: 1.25rem; background: linear-gradient(145deg, rgba(255, 251, 238, .96), rgba(238, 241, 224, .9)); color: #315d59; }
.x-equipment-panel__header, .x-equipment-panel__identity, .x-equipment-panel__aside-head { display: flex; align-items: center; }
.x-equipment-panel__header { justify-content: space-between; gap: 1rem; padding-bottom: .72rem; border-bottom: 1px solid rgba(190, 145, 57, .22); }
.x-equipment-panel__identity { gap: .62rem; }
.x-equipment-panel__avatar { display: grid; place-items: center; width: 3rem; height: 3rem; overflow: hidden; border: 1px solid rgba(190, 145, 57, .44); border-radius: 50%; background: rgba(220, 240, 228, .72); color: #9a6e27; font-family: var(--font-game, serif); font-size: 1.15rem; }
.x-equipment-panel__avatar img { width: 100%; height: 100%; object-fit: cover; }
.x-equipment-panel__eyebrow { color: rgba(91, 103, 83, .64); font-size: .61rem; letter-spacing: .13em; }
.x-equipment-panel h3, .x-equipment-panel h4 { margin: .08rem 0 0; color: #805e28; font-family: var(--font-game, serif); letter-spacing: .08em; }
.x-equipment-panel h3 { font-size: 1.12rem; }
.x-equipment-panel h4 { font-size: .92rem; }
.x-equipment-panel__identity small { color: rgba(68, 96, 91, .66); font-size: .62rem; }
.x-equipment-panel__completion { display: grid; justify-items: end; gap: .12rem; color: rgba(68, 96, 91, .66); font-size: .62rem; }
.x-equipment-panel__completion strong { color: #9a6e27; font-size: 1.1rem; }
.x-equipment-panel__body { display: grid; grid-template-columns: minmax(13rem, .95fr) minmax(14rem, 1.05fr); gap: .78rem; }
.x-equipment-panel__slots { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .45rem; }
.x-equipment-panel__slot { display: grid; justify-items: start; gap: .25rem; min-height: 8rem; padding: .48rem; border: 1px solid rgba(105, 157, 146, .2); border-radius: .88rem; background: rgba(255, 255, 250, .6); color: #315d59; font-family: inherit; text-align: left; cursor: pointer; }
.x-equipment-panel__slot.selected, .x-equipment-panel__slot:hover { border-color: rgba(190, 145, 57, .58); background: rgba(255, 249, 228, .9); }
.x-equipment-panel__slot-label, .x-equipment-panel__slot small { color: rgba(68, 96, 91, .62); font-size: .58rem; }
.x-equipment-panel__slot strong { max-width: 100%; overflow: hidden; color: #5c7169; font-size: .63rem; text-overflow: ellipsis; white-space: nowrap; }
.x-equipment-panel__slot-empty { display: grid; place-items: center; width: 3.4rem; height: 3.4rem; border: 1px dashed rgba(105, 157, 146, .3); border-radius: 1rem; color: rgba(68, 96, 91, .42); font-size: .68rem; }
.x-equipment-panel__candidates { display: grid; align-content: start; gap: .42rem; min-width: 0; padding: .62rem; border: 1px solid rgba(190, 145, 57, .22); border-radius: .95rem; background: rgba(255, 251, 239, .56); }
.x-equipment-panel__aside-head { justify-content: space-between; gap: .5rem; }
.x-equipment-panel__aside-head button { border: 0; background: transparent; color: #a15d6b; font-family: inherit; font-size: .62rem; cursor: pointer; }
.x-equipment-panel__candidate { display: flex; align-items: center; gap: .45rem; min-width: 0; padding: .3rem; border: 1px solid rgba(105, 157, 146, .18); border-radius: .64rem; background: rgba(255, 255, 250, .68); color: #466d66; text-align: left; cursor: pointer; }
.x-equipment-panel__candidate:hover { border-color: rgba(190, 145, 57, .52); }
.x-equipment-panel__candidate > span { display: grid; gap: .14rem; min-width: 0; flex: 1; }
.x-equipment-panel__candidate strong { overflow: hidden; color: #536e66; font-size: .65rem; text-overflow: ellipsis; white-space: nowrap; }
.x-equipment-panel__candidate small { overflow: hidden; color: rgba(68, 96, 91, .6); font-size: .56rem; text-overflow: ellipsis; white-space: nowrap; }
.x-equipment-panel__candidates p { margin: .35rem 0; color: rgba(68, 96, 91, .58); font-size: .62rem; line-height: 1.5; }
.x-equipment-panel__stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); border-top: 1px solid rgba(105, 157, 146, .18); }
.x-equipment-panel__stat { display: grid; gap: .16rem; padding: .52rem .42rem 0; border-right: 1px solid rgba(105, 157, 146, .14); }
.x-equipment-panel__stat:last-child { border-right: 0; }
.x-equipment-panel__stat span { color: rgba(68, 96, 91, .64); font-size: .58rem; }
.x-equipment-panel__stat strong { color: #365e5b; font-size: .75rem; }
.x-equipment-panel__stat b { color: #4c9b82; font-size: .58rem; font-weight: 500; }
@media (max-width: 42rem) { .x-equipment-panel__body { grid-template-columns: 1fr; } }
@media (max-width: 28rem) { .x-equipment-panel__stats { grid-template-columns: repeat(2, 1fr); gap: .35rem 0; } }
</style>
