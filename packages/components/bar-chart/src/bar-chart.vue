<template>
  <figure class="w-bar-chart" :class="{ 'is-glass': glass }">
    <header v-if="title || activeItem" class="w-bar-chart__head">
      <figcaption v-if="title" class="w-bar-chart__title">{{ title }}</figcaption>
      <span v-if="activeItem" class="w-bar-chart__tooltip">
        {{ activeItem.label }}：
        <strong>{{ activeItem.value }}{{ unit }}</strong>
      </span>
    </header>

    <svg
      class="w-bar-chart__svg"
      :viewBox="`0 0 ${vbWidth} ${height}`"
      role="img"
      :aria-label="title || '柱状图'"
      preserveAspectRatio="none"
    >
      <g v-if="showGrid" class="w-bar-chart__grid">
        <line
          v-for="tick in gridLines"
          :key="tick.y"
          :x1="padLeft"
          :x2="vbWidth - padRight"
          :y1="tick.y"
          :y2="tick.y"
        />
      </g>

      <g v-for="(bar, idx) in bars" :key="bar.label + idx" class="w-bar-chart__bar-group">
        <rect
          class="w-bar-chart__bar"
          :class="{ 'is-active': hoveredIndex === idx }"
          :x="bar.x"
          :y="bar.y"
          :width="bar.w"
          :height="bar.h"
          :rx="6"
          :fill="bar.color"
          @mouseenter="hoveredIndex = idx"
          @mouseleave="hoveredIndex = null"
          @click="emit('select', data[idx], idx)"
        />
        <text
          v-if="showValues"
          class="w-bar-chart__val"
          :x="bar.x + bar.w / 2"
          :y="Math.max(12, bar.y - 6)"
          text-anchor="middle"
        >
          {{ bar.value }}
        </text>
        <text
          class="w-bar-chart__label"
          :x="bar.x + bar.w / 2"
          :y="height - 8"
          text-anchor="middle"
        >
          {{ bar.label }}
        </text>
      </g>
    </svg>
  </figure>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { barChartEmits, barChartProps } from './interface'

defineOptions({ name: 'WBarChart' })
const props = defineProps(barChartProps)
const emit = defineEmits(barChartEmits)

const hoveredIndex = ref<number | null>(null)
const vbWidth = 560
const padLeft = 16
const padRight = 16
const padTop = 24
const padBottom = 28

const palette = [
  'var(--color-primary, #4827ec)',
  'var(--color-info, #1890ff)',
  'var(--color-success, #52c41a)',
  'var(--color-warning, #faad14)'
]

const maxVal = computed(() => Math.max(1, ...props.data.map(d => d.value)))

const gridLines = computed(() => {
  const usableH = Math.max(40, props.height - padTop - padBottom)
  return [0.25, 0.5, 0.75, 1].map(ratio => ({
    y: Number((padTop + usableH * (1 - ratio)).toFixed(2))
  }))
})

const bars = computed(() => {
  const count = props.data.length
  if (!count) return []
  const usableW = vbWidth - padLeft - padRight
  const usableH = Math.max(40, props.height - padTop - padBottom)
  const slotW = usableW / count
  const barW = Math.min(44, Math.max(14, slotW * 0.56))

  return props.data.map((d, idx) => {
    const ratio = Math.max(0, d.value) / maxVal.value
    const h = Math.max(4, Number((ratio * usableH).toFixed(2)))
    const x = Number((padLeft + idx * slotW + (slotW - barW) / 2).toFixed(2))
    const y = Number((padTop + usableH - h).toFixed(2))
    return {
      ...d,
      x,
      y,
      w: Number(barW.toFixed(2)),
      h,
      color: d.color || palette[idx % palette.length]
    }
  })
})

const activeItem = computed(() =>
  hoveredIndex.value !== null ? (props.data[hoveredIndex.value] ?? null) : null
)
</script>

<style lang="scss" src="./bar-chart.scss" />
