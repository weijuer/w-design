<template>
  <div
    class="wm-progress"
    :class="{ 'is-inactive': inactive }"
    :style="{ height: `${strokeWidth}px`, background: trackColor || undefined }"
    role="progressbar"
    :aria-valuenow="clamped"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <span
      class="wm-progress__portion"
      :style="{ width: `${clamped}%`, background: inactive ? '#cacaca' : color || undefined }"
    />
    <span
      v-if="showPivot"
      class="wm-progress__pivot"
      :style="{
        left: `${clamped}%`,
        transform: `translate(-${clamped}%, -50%)`,
        background: inactive ? '#cacaca' : color || undefined
      }"
    >
      {{ pivotText ?? `${clamped}%` }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { wmProgressProps } from './interface'

defineOptions({ name: 'WmProgress' })
const props = defineProps(wmProgressProps)
const clamped = computed(() => Math.min(100, Math.max(0, props.percentage)))
</script>

<style lang="scss" src="./progress.scss" />
