<template>
  <div class="x-progress" :class="`x-progress--${tone}`">
    <div v-if="label || showValue" class="x-progress__head">
      <span>{{ label }}</span>
      <strong v-if="showValue">{{ value }} / {{ max }}</strong>
    </div>
    <div class="x-progress__track" role="progressbar" :aria-valuenow="value" :aria-valuemin="0" :aria-valuemax="max">
      <span class="x-progress__fill" :style="{ width: `${percentage}%` }"></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  value: number
  max?: number
  label?: string
  showValue?: boolean
  tone?: 'jade' | 'gold' | 'rose' | 'stone'
}>(), {
  max: 100,
  label: '',
  showValue: true,
  tone: 'jade'
})

const percentage = computed(() => Math.min(100, Math.max(0, props.max > 0 ? props.value / props.max * 100 : 0)))
</script>

<style scoped>
.x-progress {
  display: grid;
  gap: 0.42rem;
  width: 100%;
}

.x-progress__head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  color: rgba(53, 87, 84, 0.72);
  font-size: 0.72rem;
}

.x-progress__head strong {
  color: #8a6326;
  font-size: 0.72rem;
}

.x-progress__track {
  height: 0.55rem;
  overflow: hidden;
  border: 1px solid rgba(113, 153, 145, 0.18);
  border-radius: 999px;
  background: rgba(115, 155, 145, 0.12);
  box-shadow: inset 0 1px 2px rgba(44, 76, 72, 0.08);
}

.x-progress__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #70b49d, #a7d0ae);
  transition: width 0.25s ease;
}

.x-progress--gold .x-progress__fill {
  background: linear-gradient(90deg, #d0a348, #f0d28a);
}

.x-progress--rose .x-progress__fill {
  background: linear-gradient(90deg, #b66a78, #e0a2a7);
}

.x-progress--stone .x-progress__fill {
  background: linear-gradient(90deg, #77949c, #b4c8c8);
}
</style>
