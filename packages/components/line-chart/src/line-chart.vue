<template>
  <figure class="w-line-chart" :class="{ 'is-glass': glass }">
    <header v-if="title || series.length" class="w-line-chart__head">
      <figcaption v-if="title" class="w-line-chart__title">{{ title }}</figcaption>
      <div class="w-line-chart__legend">
        <span
          v-for="(s, idx) in computedSeries"
          :key="s.name + idx"
          class="w-line-chart__legend-item"
        >
          <i class="w-line-chart__legend-dot" :style="{ background: s.color }" />
          <span>{{ s.name }}</span>
          <strong v-if="hoveredIndex !== null" class="w-line-chart__legend-val">
            {{ s.data[hoveredIndex] ?? '-' }}
          </strong>
        </span>
      </div>
    </header>

    <svg
      class="w-line-chart__svg"
      :viewBox="`0 0 ${vbWidth} ${height}`"
      role="img"
      :aria-label="title || '折线图'"
    >
      <defs>
        <linearGradient
          v-for="(s, idx) in computedSeries"
          :key="s.name + idx"
          :id="`${uid}-grad-${idx}`"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" :stop-color="s.color" stop-opacity="0.24" />
          <stop offset="100%" :stop-color="s.color" stop-opacity="0.01" />
        </linearGradient>
      </defs>

      <g class="w-line-chart__grid">
        <line v-for="y in gridY" :key="y" :x1="padLeft" :x2="vbWidth - padRight" :y1="y" :y2="y" />
      </g>

      <line
        v-if="hoveredX !== null"
        class="w-line-chart__crosshair"
        :x1="hoveredX"
        :x2="hoveredX"
        :y1="padTop"
        :y2="height - padBottom"
      />

      <g v-for="(s, sIdx) in computedSeries" :key="s.name + sIdx">
        <path v-if="area && s.areaPath" :d="s.areaPath" :fill="`url(#${uid}-grad-${sIdx})`" />
        <path class="w-line-chart__line" :d="s.linePath" :stroke="s.color" fill="none" />
        <circle
          v-for="(pt, pIdx) in s.points"
          v-show="showDots || hoveredIndex === pIdx"
          :key="pIdx"
          class="w-line-chart__dot"
          :cx="pt.x"
          :cy="pt.y"
          :r="hoveredIndex === pIdx ? 5 : 3"
          :fill="s.color"
        />
      </g>

      <text
        v-for="(cat, idx) in categories"
        :key="cat + idx"
        class="w-line-chart__label"
        :x="getX(idx)"
        :y="height - 8"
        text-anchor="middle"
      >
        {{ cat }}
      </text>

      <rect
        v-for="(_, idx) in categories"
        :key="'hit-' + idx"
        class="w-line-chart__hit"
        :x="getHitX(idx)"
        :y="padTop"
        :width="hitWidth"
        :height="Math.max(10, height - padTop - padBottom)"
        fill="transparent"
        @mouseenter="hoveredIndex = idx"
        @mouseleave="hoveredIndex = null"
      />
    </svg>
  </figure>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useId } from '../../_utils'
import { lineChartProps } from './interface'

defineOptions({ name: 'WLineChart' })
const props = defineProps(lineChartProps)

const uid = useId()
const hoveredIndex = ref<number | null>(null)
const vbWidth = 560
const padLeft = 24
const padRight = 24
const padTop = 18
const padBottom = 28

const palette = [
  'var(--color-primary, #4827ec)',
  'var(--color-success, #52c41a)',
  'var(--color-warning, #faad14)',
  'var(--color-info, #1890ff)'
]

const allValues = computed(() => {
  const vals = props.series.flatMap(s => s.data)
  return vals.length ? vals : [0]
})

const minVal = computed(() => Math.min(...allValues.value))
const maxVal = computed(() => Math.max(...allValues.value))
const range = computed(() => maxVal.value - minVal.value || 1)
const pointCount = computed(() =>
  Math.max(props.categories.length, ...props.series.map(s => s.data.length), 1)
)

const getX = (idx: number) => {
  const usableW = vbWidth - padLeft - padRight
  if (pointCount.value <= 1) return padLeft + usableW / 2
  return Number((padLeft + (idx / (pointCount.value - 1)) * usableW).toFixed(2))
}

const hitWidth = computed(() =>
  Number(((vbWidth - padLeft - padRight) / pointCount.value).toFixed(2))
)
const getHitX = (idx: number) => Number((getX(idx) - hitWidth.value / 2).toFixed(2))

const hoveredX = computed(() => (hoveredIndex.value !== null ? getX(hoveredIndex.value) : null))

const gridY = computed(() => {
  const usableH = Math.max(40, props.height - padTop - padBottom)
  return [0, 0.33, 0.66, 1].map(r => Number((padTop + usableH * r).toFixed(2)))
})

const computedSeries = computed(() => {
  const usableH = Math.max(40, props.height - padTop - padBottom)
  const bottom = props.height - padBottom

  return props.series.map((s, sIdx) => {
    const color = s.color || palette[sIdx % palette.length]
    const pts = s.data.map((val, idx) => ({
      x: getX(idx),
      y: Number((padTop + usableH - ((val - minVal.value) / range.value) * usableH).toFixed(2))
    }))

    let linePath = ''
    if (pts.length === 1) {
      linePath = `M ${pts[0].x} ${pts[0].y}`
    } else if (pts.length > 1) {
      if (!props.smooth) {
        linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
      } else {
        linePath = `M ${pts[0].x} ${pts[0].y}`
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i]
          const p1 = pts[i + 1]
          const cx = Number(((p0.x + p1.x) / 2).toFixed(2))
          linePath += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`
        }
      }
    }

    const areaPath =
      pts.length > 1
        ? `${linePath} L ${pts[pts.length - 1].x} ${bottom} L ${pts[0].x} ${bottom} Z`
        : ''

    return { ...s, color, points: pts, linePath, areaPath }
  })
})
</script>

<style lang="scss" src="./line-chart.scss" />
