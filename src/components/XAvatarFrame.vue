<template>
  <div
    class="x-avatar-frame"
    :class="[`x-avatar-frame--${tone}`, `x-avatar-frame--${shape}`]"
    :style="frameStyle"
    :aria-label="alt || undefined"
    :role="alt ? 'img' : undefined"
  >
    <span class="x-avatar-frame__corner x-avatar-frame__corner--tl" aria-hidden="true"></span>
    <span class="x-avatar-frame__corner x-avatar-frame__corner--tr" aria-hidden="true"></span>
    <span class="x-avatar-frame__corner x-avatar-frame__corner--br" aria-hidden="true"></span>
    <span class="x-avatar-frame__corner x-avatar-frame__corner--bl" aria-hidden="true"></span>
    <div class="x-avatar-frame__image">
      <img v-if="src" :src="src" :alt="alt" @error="$emit('error')" />
      <slot v-else />
    </div>
    <span v-if="level !== undefined" class="x-avatar-frame__level">{{ level }}</span>
    <span v-if="status" class="x-avatar-frame__status">{{ status }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  src?: string
  alt?: string
  size?: string | number
  level?: string | number
  status?: string
  tone?: 'jade' | 'gold' | 'rose' | 'stone'
  shape?: 'square' | 'round'
}>(), {
  src: '',
  alt: '',
  size: '4.75rem',
  tone: 'jade',
  shape: 'round'
})

defineEmits<{ error: [] }>()

const frameStyle = computed(() => {
  const size = typeof props.size === 'number' ? `${props.size}px` : props.size
  return { '--x-avatar-size': size }
})
</script>

<style scoped>
.x-avatar-frame {
  --x-avatar-line: rgba(89, 151, 137, 0.76);
  --x-avatar-soft: rgba(120, 188, 170, 0.16);
  position: relative;
  display: grid;
  width: var(--x-avatar-size);
  aspect-ratio: 1;
  padding: 0.28rem;
  isolation: isolate;
  color: #4b877b;
}

.x-avatar-frame::before,
.x-avatar-frame::after {
  content: '';
  position: absolute;
  pointer-events: none;
}

.x-avatar-frame::before {
  inset: 0.14rem;
  border: 1px solid var(--x-avatar-line);
  clip-path: polygon(18% 0, 82% 0, 100% 18%, 100% 82%, 82% 100%, 18% 100%, 0 82%, 0 18%);
}

.x-avatar-frame::after {
  inset: 0.42rem;
  border: 1px solid color-mix(in srgb, var(--x-avatar-line) 55%, transparent);
  clip-path: polygon(15% 0, 85% 0, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0 85%, 0 15%);
}

.x-avatar-frame--round::before,
.x-avatar-frame--round::after { clip-path: none; border-radius: 50%; }

.x-avatar-frame__image {
  z-index: 1;
  display: grid;
  place-items: center;
  min-width: 0;
  overflow: hidden;
  background: var(--x-avatar-soft);
  clip-path: polygon(18% 0, 82% 0, 100% 18%, 100% 82%, 82% 100%, 18% 100%, 0 82%, 0 18%);
}

.x-avatar-frame--round .x-avatar-frame__image { border-radius: 50%; clip-path: none; }
.x-avatar-frame--round .x-avatar-frame__corner { display: none; }
.x-avatar-frame__image :deep(img) { width: 100%; height: 100%; object-fit: cover; }

.x-avatar-frame__corner {
  position: absolute;
  z-index: 2;
  width: 0.56rem;
  height: 0.56rem;
  border-color: #d1aa58;
  border-style: solid;
  pointer-events: none;
}

.x-avatar-frame__corner--tl { top: 0; left: 0; border-width: 1px 0 0 1px; }
.x-avatar-frame__corner--tr { top: 0; right: 0; border-width: 1px 1px 0 0; }
.x-avatar-frame__corner--br { right: 0; bottom: 0; border-width: 0 1px 1px 0; }
.x-avatar-frame__corner--bl { bottom: 0; left: 0; border-width: 0 0 1px 1px; }

.x-avatar-frame__level,
.x-avatar-frame__status {
  position: absolute;
  z-index: 3;
  display: grid;
  place-items: center;
  min-width: 1.35rem;
  height: 1.35rem;
  padding-inline: 0.2rem;
  border: 1px solid currentColor;
  background: #f5faf6;
  font-size: 0.62rem;
  line-height: 1;
}

.x-avatar-frame__level { right: -0.12rem; bottom: -0.12rem; color: #9b702b; }
.x-avatar-frame__level { border-radius: 50%; }
.x-avatar-frame__status { top: -0.14rem; left: -0.12rem; width: auto; min-width: 1.35rem; padding-inline: .38rem; border-radius: 999px; color: #4c8d7d; }
.x-avatar-frame--gold { --x-avatar-line: rgba(181, 131, 43, 0.82); --x-avatar-soft: rgba(224, 183, 93, 0.18); color: #a47527; }
.x-avatar-frame--rose { --x-avatar-line: rgba(177, 91, 107, 0.78); --x-avatar-soft: rgba(211, 133, 148, 0.16); color: #a45e6b; }
.x-avatar-frame--stone { --x-avatar-line: rgba(91, 127, 137, 0.76); --x-avatar-soft: rgba(125, 161, 169, 0.16); color: #61808a; }
</style>
