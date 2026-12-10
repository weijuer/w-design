<template>
  <div class="w-progress" :class="[`w-progress--${type}`]">
    <div v-if="isBar" class="w-progress-bar">
      <div class="w-progress-bar__bg" aria-hidden="true">
        <div
          class="w-progress-bar__fill"
          :style="{ width: state.percentText, backgroundColor: resolvedColor }"
        ></div>
      </div>
      <span v-if="showText" class="w-progress-bar__value" aria-hidden="true">
        <slot :percent="percent">{{ state.percentText }}</slot>
      </span>
    </div>

    <div v-if="type === 'circle'" class="w-progress-circle">
      <span v-if="showText" class="w-progress-circle__value">
        <slot :percent="percent">{{ state.percentText }}</slot>
      </span>
      <svg viewBox="0 0 100 100" fill="none" stroke-linecap="round">
        <circle class="w-progress-circle__bg" cx="50" cy="50" r="44" />
        <circle
          class="w-progress-circle__fill"
          cx="50"
          cy="50"
          r="44"
          transform="rotate(-90 50 50)"
          :style="resolvedColor ? { stroke: resolvedColor } : undefined"
          :stroke-dashoffset="state.dashoffset"
          :stroke-dasharray="state.dasharray"
        />
      </svg>
    </div>

    <div v-if="type === 'dashboard'" class="w-progress-circle">
      <span class="w-progress-circle__value">{{ state.percentText }}</span>
      <svg viewBox="0 0 100 100" fill="none" stroke-linecap="round">
        <circle
          class="w-progress-circle__bg"
          cx="50"
          cy="50"
          r="44"
          stroke-dasharray="214px, 276.46px"
          transform="rotate(130 50 50)"
        />
        <circle
          class="w-progress-circle__fill"
          cx="50"
          cy="50"
          r="44"
          stroke-dasharray="214px, 276.46px"
          :stroke-dashoffset="state.dashoffset"
          transform="rotate(130 50 50)"
        />
      </svg>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'WProgress'
}
</script>

<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { progressEmits, progressProps } from './interface'
import { useProgress } from './useProgress'

const props = defineProps(progressProps)
const emit = defineEmits(progressEmits)

const isBar = computed(() => props.type !== 'circle' && props.type !== 'dashboard')
const resolvedColor = computed(() => {
  if (props.color) return props.color
  switch (props.type) {
    case 'success':
      return 'var(--color-success, #52c41a)'
    case 'warning':
      return 'var(--color-warning, #faad14)'
    case 'error':
    case 'danger':
      return 'var(--color-danger, #ff4d4f)'
    case 'info':
      return 'var(--color-info, #1890ff)'
    default:
      return undefined
  }
})

const { getDashArray, getDashoffset } = useProgress(props, emit)

const state = reactive({
  percentText: '0%',
  dasharray: props.type === 'dashboard' ? getDashArray(44) - 62.46 : getDashArray(44),
  dashoffset: 0
})

watch(
  () => props.percent,
  percent => {
    state.percentText = percent + '%'
    state.dashoffset = getDashoffset(state.dasharray, Number(props.percent))
  },
  { immediate: true }
)
</script>

<style lang="scss" src="./progress.scss" />
