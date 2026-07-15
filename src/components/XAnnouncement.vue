<template>
  <section class="x-announcement" :class="[`x-announcement--${tone}`, { 'x-announcement--dismissible': dismissible }]" role="status">
    <span class="x-announcement__icon">
      <slot name="icon">
        <XIcon :icon="icon" size="1.25rem" />
      </slot>
    </span>
    <div class="x-announcement__copy">
      <span v-if="eyebrow" class="x-announcement__eyebrow">{{ eyebrow }}</span>
      <strong>{{ title }}</strong>
      <p v-if="message">{{ message }}</p>
    </div>
    <div v-if="$slots.action || dismissible" class="x-announcement__actions">
      <slot name="action" />
      <button v-if="dismissible" type="button" class="x-announcement__close" aria-label="关闭公告" @click="$emit('close')">
        <XIcon icon="close" size="0.9rem" />
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import XIcon from './XIcon.vue'
import type { XIconName } from '../types'

withDefaults(defineProps<{
  title: string
  message?: string
  eyebrow?: string
  icon?: XIconName
  tone?: 'jade' | 'gold' | 'rose' | 'stone'
  dismissible?: boolean
}>(), {
  message: '',
  eyebrow: '',
  icon: 'spark',
  tone: 'jade',
  dismissible: false
})

defineEmits<{
  close: []
}>()
</script>

<style scoped>
.x-announcement {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.75rem;
  padding: 0.82rem 0.95rem;
  border: 1px solid rgba(118, 164, 151, 0.22);
  border-radius: 0.9rem;
  background: rgba(247, 252, 248, 0.9);
  box-shadow: 0 0.8rem 1.8rem rgba(76, 114, 105, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.82);
  color: #355a58;
}

.x-announcement__icon {
  display: grid;
  place-items: center;
  width: 2.3rem;
  height: 2.3rem;
  border-radius: 50%;
  color: #5a9c8a;
  background: rgba(116, 191, 167, 0.16);
}

.x-announcement__copy {
  display: grid;
  gap: 0.16rem;
  min-width: 0;
}

.x-announcement__eyebrow {
  color: rgba(68, 101, 96, 0.65);
  font-size: 0.66rem;
  line-height: 1;
}

.x-announcement strong {
  color: #8d6427;
  font-size: 0.94rem;
  line-height: 1.2;
}

.x-announcement p {
  margin: 0;
  color: rgba(53, 87, 84, 0.74);
  font-size: 0.74rem;
  line-height: 1.45;
}

.x-announcement__actions {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.x-announcement__close {
  display: grid;
  place-items: center;
  width: 1.8rem;
  height: 1.8rem;
  border: 1px solid rgba(106, 146, 139, 0.2);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.48);
  color: #64817f;
  cursor: pointer;
}

.x-announcement--gold {
  border-color: rgba(193, 151, 70, 0.28);
  background: rgba(255, 251, 237, 0.92);
}

.x-announcement--gold .x-announcement__icon {
  color: #ae7a27;
  background: rgba(226, 182, 83, 0.18);
}

.x-announcement--rose {
  border-color: rgba(190, 107, 119, 0.24);
  background: rgba(255, 247, 249, 0.92);
}

.x-announcement--rose .x-announcement__icon {
  color: #a55e6c;
  background: rgba(211, 133, 148, 0.16);
}

.x-announcement--stone {
  border-color: rgba(124, 153, 159, 0.24);
  background: rgba(244, 250, 251, 0.92);
}

.x-announcement--stone .x-announcement__icon {
  color: #66858c;
  background: rgba(139, 169, 174, 0.16);
}

@media (max-width: 28rem) {
  .x-announcement { grid-template-columns: auto minmax(0, 1fr); }
  .x-announcement__actions { grid-column: 1 / -1; justify-content: flex-end; }
}
</style>
