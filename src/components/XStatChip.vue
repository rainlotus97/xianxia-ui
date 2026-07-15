<template>
  <div class="x-stat-chip" :class="`x-stat-chip--${tone}`">
    <span class="x-stat-chip__icon">
      <slot name="icon">
        <XIcon :icon="icon" size="1.1rem" />
      </slot>
    </span>
    <span class="x-stat-chip__copy">
      <span class="x-stat-chip__label">{{ label }}</span>
      <strong>{{ value }}<small v-if="suffix">{{ suffix }}</small></strong>
    </span>
  </div>
</template>

<script setup lang="ts">
import XIcon from './XIcon.vue'
import type { XIconName } from '../types'

withDefaults(defineProps<{
  label: string
  value: string | number
  suffix?: string
  icon?: XIconName
  tone?: 'jade' | 'gold' | 'rose' | 'stone'
}>(), {
  suffix: '',
  icon: 'spark',
  tone: 'jade'
})
</script>

<style scoped>
.x-stat-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 8.5rem;
  padding: 0.55rem 0.8rem;
  border: 1px solid rgba(116, 164, 153, 0.24);
  border-radius: 999px;
  background: rgba(255, 255, 250, 0.72);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72);
  color: #355c5a;
}

.x-stat-chip__icon {
  display: grid;
  place-items: center;
  width: 1.8rem;
  height: 1.8rem;
  border-radius: 50%;
  color: #5e9c8b;
  background: rgba(126, 184, 164, 0.14);
}

.x-stat-chip__copy {
  display: grid;
  gap: 0.12rem;
  min-width: 0;
}

.x-stat-chip__label {
  color: rgba(61, 94, 90, 0.68);
  font-size: 0.68rem;
  line-height: 1;
}

.x-stat-chip strong {
  color: #315b5a;
  font-size: 0.92rem;
  line-height: 1.05;
}

.x-stat-chip small {
  margin-left: 0.16rem;
  color: #9b712c;
  font-size: 0.7rem;
}

.x-stat-chip--gold .x-stat-chip__icon {
  color: #ab7b27;
  background: rgba(224, 183, 93, 0.18);
}

.x-stat-chip--rose .x-stat-chip__icon {
  color: #a85f6d;
  background: rgba(215, 143, 154, 0.16);
}

.x-stat-chip--stone .x-stat-chip__icon {
  color: #657f86;
  background: rgba(142, 166, 171, 0.16);
}
</style>
