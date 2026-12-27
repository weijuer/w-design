<template>
  <div
    class="w-circular-progress"
    :class="[
      `w-circular-progress--${size}`,
      `w-circular-progress--${color}`,
      { 'is-indeterminate': indeterminate }
    ]"
    role="progressbar"
    :aria-valuenow="indeterminate ? undefined : clampedPercent"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-label="label || undefined"
  >
    <div class="w-circular-progress__svg-wrap">
      <svg viewBox="0 0 36 36" class="w-circular-progress__svg">
        <circle
          cx="18"
          cy="18"
          :r="radius"
          fill="none"
          class="w-circular-progress__track"
          :stroke-width="strokeWidth"
        />
        <circle
          cx="18"
          cy="18"
          :r="radius"
          fill="none"
          class="w-circular-progress__indicator"
          :stroke-width="strokeWidth"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="indeterminate ? circumference * 0.72 : dashOffset"
        />
      </svg>
      <span v-if="showValueLabel && !indeterminate" class="w-circular-progress__value">
        <slot>{{ clampedPercent }}%</slot>
      </span>
    </div>
    <span v-if="label" class="w-circular-progress__label">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { circularProgressProps } from './interface'

defineOptions({ name: 'WCircularProgress' })
const props = defineProps(circularProgressProps)

const radius = 15
const circumference = 2 * Math.PI * radius

const clampedPercent = computed(() => {
  const max = Math.max(1, props.maxValue)
  return Math.max(0, Math.min(100, Math.round((props.value / max) * 100)))
})

const dashOffset = computed(() => circumference * (1 - clampedPercent.value / 100))
</script>

<style lang="scss" src="./circular-progress.scss" />
