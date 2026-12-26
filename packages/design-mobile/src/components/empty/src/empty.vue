<template>
  <div class="wm-empty">
    <div class="wm-empty__image" :style="{ width: sizeVal, height: sizeVal }">
      <slot name="image">
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="10" y="14" width="44" height="36" rx="6" opacity="0.25" />
          <path d="M10 38l12-10 10 8 10-12 12 14" opacity="0.45" />
        </svg>
      </slot>
    </div>
    <p v-if="description || $slots.description" class="wm-empty__description">
      <slot name="description">{{ description }}</slot>
    </p>
    <div v-if="$slots.default" class="wm-empty__bottom">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { wmEmptyProps } from './interface'

defineOptions({ name: 'WmEmpty' })
const props = defineProps(wmEmptyProps)
const sizeVal = computed(() =>
  typeof props.imageSize === 'number' ? `${props.imageSize}px` : props.imageSize
)
</script>

<style lang="scss" src="./empty.scss" />
