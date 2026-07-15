<template>
  <Teleport to="body">
    <Transition name="x-dialog-fade">
      <div v-if="modelValue" class="x-dialog-layer" @click.self="handleBackdrop">
        <section
          class="x-dialog"
          :class="[`x-dialog--${size}`, `x-dialog--${tone}`]"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          @click.stop
        >
          <header class="x-dialog__header">
            <div class="x-dialog__heading">
              <span v-if="eyebrow" class="x-dialog__eyebrow">{{ eyebrow }}</span>
              <h2 :id="titleId">{{ title }}</h2>
              <p v-if="subtitle">{{ subtitle }}</p>
            </div>
            <button v-if="showClose" type="button" class="x-dialog__close" aria-label="关闭弹窗" @click="close">
              <XIcon icon="close" size="1rem" />
            </button>
          </header>

          <div class="x-dialog__body">
            <slot />
          </div>

          <footer v-if="$slots.footer" class="x-dialog__footer">
            <slot name="footer" />
          </footer>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, watch } from 'vue'
import XIcon from './XIcon.vue'

const props = withDefaults(defineProps<{
  modelValue: boolean
  title: string
  subtitle?: string
  eyebrow?: string
  size?: 'sm' | 'md' | 'lg'
  tone?: 'jade' | 'gold' | 'rose' | 'stone'
  closeOnBackdrop?: boolean
  showClose?: boolean
}>(), {
  subtitle: '',
  eyebrow: '',
  size: 'md',
  tone: 'jade',
  closeOnBackdrop: true,
  showClose: true
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  close: []
}>()

const titleId = `x-dialog-title-${Math.random().toString(36).slice(2)}`

function close() {
  emit('update:modelValue', false)
  emit('close')
}

function handleBackdrop() {
  if (props.closeOnBackdrop) close()
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.modelValue) close()
}

watch(() => props.modelValue, visible => {
  document.body.classList.toggle('x-dialog-open', visible)
})

if (typeof window !== 'undefined') {
  window.addEventListener('keydown', handleKeydown)
}

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') window.removeEventListener('keydown', handleKeydown)
  document.body.classList.remove('x-dialog-open')
})
</script>

<style scoped>
.x-dialog-layer {
  position: fixed;
  z-index: 1000;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 1rem;
  background: rgba(38, 61, 62, 0.36);
  backdrop-filter: blur(0.45rem);
}

.x-dialog {
  width: min(100%, 34rem);
  max-height: min(88vh, 46rem);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid rgba(188, 141, 58, 0.28);
  border-radius: 1.15rem;
  background: rgba(248, 253, 248, 0.98);
  box-shadow: 0 1.8rem 4rem rgba(42, 76, 73, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.88);
  color: #345a58;
}

.x-dialog--sm { max-width: 22rem; }
.x-dialog--lg { max-width: 48rem; }

.x-dialog--rose { border-color: rgba(190, 107, 119, 0.3); }
.x-dialog--stone { border-color: rgba(124, 153, 159, 0.3); }

.x-dialog__header {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.05rem 1.15rem 0.85rem;
  border-bottom: 1px solid rgba(119, 157, 148, 0.16);
}

.x-dialog__heading {
  display: grid;
  gap: 0.22rem;
  min-width: 0;
}

.x-dialog__eyebrow {
  color: rgba(72, 105, 99, 0.66);
  font-size: 0.68rem;
}

.x-dialog h2 {
  margin: 0;
  color: #8d6427;
  font-family: var(--font-game, serif);
  font-size: 1.25rem;
  line-height: 1.2;
}

.x-dialog p {
  margin: 0;
  color: rgba(53, 87, 84, 0.72);
  font-size: 0.75rem;
  line-height: 1.5;
}

.x-dialog__close {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  flex: 0 0 auto;
  border: 1px solid rgba(106, 146, 139, 0.2);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.52);
  color: #66817e;
  cursor: pointer;
}

.x-dialog__body {
  min-height: 0;
  overflow: auto;
  padding: 1.1rem 1.15rem;
}

.x-dialog__footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.55rem;
  padding: 0.85rem 1.15rem 1rem;
  border-top: 1px solid rgba(119, 157, 148, 0.16);
}

.x-dialog-fade-enter-active,
.x-dialog-fade-leave-active {
  transition: opacity 0.18s ease;
}

.x-dialog-fade-enter-active .x-dialog,
.x-dialog-fade-leave-active .x-dialog {
  transition: transform 0.18s ease, opacity 0.18s ease;
}

.x-dialog-fade-enter-from,
.x-dialog-fade-leave-to {
  opacity: 0;
}

.x-dialog-fade-enter-from .x-dialog,
.x-dialog-fade-leave-to .x-dialog {
  opacity: 0;
  transform: translateY(0.8rem) scale(0.98);
}
</style>
