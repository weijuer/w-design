<template>
  <div class="wm-circle" :style="{ width: sizePx, height: sizePx }">
    <svg viewBox="0 0 1100 1100" class="wm-circle__svg">
      <circle
        cx="550"
        cy="550"
        :r="radius"
        fill="none"
        :stroke="layerColor"
        :stroke-width="strokeWidth"
      />
      <circle
        cx="550"
        cy="550"
        :r="radius"
        fill="none"
        :stroke="color"
        :stroke-width="strokeWidth"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        class="wm-circle__hover"
      />
    </svg>
    <div class="wm-circle__text">
      <slot>{{ text || `${clampedRate}%` }}</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { wmCircleProps } from './interface'

defineOptions({ name: 'WmCircle' })
const props = defineProps(wmCircleProps)

const sizePx = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
const radius = 500
const circumference = 2 * Math.PI * radius
const clampedRate = computed(() => Math.max(0, Math.min(100, props.currentRate)))

const dashOffset = computed(() => {
  const ratio = clampedRate.value / 100
  return props.clockwise ? circumference * (1 - ratio) : -circumference * (1 - ratio)
})
</script>

<style lang="scss" src="./circle.scss" />
