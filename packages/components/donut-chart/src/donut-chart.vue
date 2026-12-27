<template>
  <figure class="w-donut-chart" :class="{ 'is-glass': glass }">
    <figcaption v-if="title" class="w-donut-chart__title">{{ title }}</figcaption>

    <div class="w-donut-chart__content">
      <div class="w-donut-chart__ring" :style="{ width: `${size}px`, height: `${size}px` }">
        <svg :viewBox="`0 0 ${size} ${size}`" role="img" :aria-label="title || '环形图'">
          <circle
            class="w-donut-chart__track"
            :cx="center"
            :cy="center"
            :r="radius"
            fill="none"
            :stroke-width="thickness"
          />
          <circle
            v-for="(seg, idx) in segments"
            :key="seg.label + idx"
            class="w-donut-chart__segment"
            :class="{ 'is-active': hoveredIndex === idx }"
            :cx="center"
            :cy="center"
            :r="radius"
            fill="none"
            :stroke="seg.color"
            :stroke-width="hoveredIndex === idx ? thickness + 4 : thickness"
            :stroke-dasharray="`${seg.dash} ${circumference}`"
            :stroke-dashoffset="seg.offset"
            @mouseenter="hoveredIndex = idx"
            @mouseleave="hoveredIndex = null"
            @click="emit('select', data[idx], idx)"
          />
        </svg>

        <div class="w-donut-chart__center">
          <slot name="center">
            <span class="w-donut-chart__center-label">
              {{ activeSeg ? activeSeg.label : centerLabel }}
            </span>
            <strong class="w-donut-chart__center-val">
              {{ activeSeg ? `${activeSeg.percent}%` : centerValue || total }}
            </strong>
          </slot>
        </div>
      </div>

      <ul class="w-donut-chart__legend">
        <li
          v-for="(seg, idx) in segments"
          :key="seg.label + idx"
          class="w-donut-chart__legend-item"
          :class="{ 'is-active': hoveredIndex === idx }"
          @mouseenter="hoveredIndex = idx"
          @mouseleave="hoveredIndex = null"
          @click="emit('select', data[idx], idx)"
        >
          <span class="w-donut-chart__legend-left">
            <i class="w-donut-chart__dot" :style="{ background: seg.color }" />
            <span>{{ seg.label }}</span>
          </span>
          <span class="w-donut-chart__legend-right">{{ seg.value }} ({{ seg.percent }}%)</span>
        </li>
      </ul>
    </div>
  </figure>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { donutChartEmits, donutChartProps } from './interface'

defineOptions({ name: 'WDonutChart' })
const props = defineProps(donutChartProps)
const emit = defineEmits(donutChartEmits)

const hoveredIndex = ref<number | null>(null)

const palette = [
  'var(--color-primary, #4827ec)',
  'var(--color-info, #1890ff)',
  'var(--color-success, #52c41a)',
  'var(--color-warning, #faad14)',
  'var(--color-danger, #ff4d4f)'
]

const center = computed(() => props.size / 2)
const radius = computed(() => Math.max(20, props.size / 2 - props.thickness / 2 - 4))
const circumference = computed(() => 2 * Math.PI * radius.value)
const total = computed(() => props.data.reduce((sum, item) => sum + Math.max(0, item.value), 0))

const segments = computed(() => {
  const sum = total.value || 1
  let acc = 0
  return props.data.map((item, idx) => {
    const val = Math.max(0, item.value)
    const ratio = val / sum
    const dash = Number((ratio * circumference.value).toFixed(2))
    const offset = Number((-acc).toFixed(2))
    acc += dash
    return {
      ...item,
      color: item.color || palette[idx % palette.length],
      dash,
      offset,
      percent: total.value ? Math.round(ratio * 100) : 0
    }
  })
})

const activeSeg = computed(() =>
  hoveredIndex.value !== null ? (segments.value[hoveredIndex.value] ?? null) : null
)
</script>

<style lang="scss" src="./donut-chart.scss" />
