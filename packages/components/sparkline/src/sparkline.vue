<script setup lang="ts">
import { computed, ref } from 'vue'
import { useId } from '../../_utils'
import type { SparklineProps } from './interface'

defineOptions({ name: 'WSparkline' })

const props = withDefaults(defineProps<SparklineProps>(), {
  type: 'area',
  color: 'primary',
  height: 44,
  strokeWidth: 2,
  smooth: true,
  showDot: true,
  ariaLabel: '趋势迷你图'
})

const uid = useId()
const gradientId = computed(() => `w-sparkline-grad-${uid}`)
const hoveredIndex = ref<number | null>(null)

const width = 200
const padding = 4

const resolvedColor = computed(() => {
  const tokenMap: Record<string, string> = {
    primary: 'var(--color-primary, #4827ec)',
    success: 'var(--color-success, #52c41a)',
    warning: 'var(--color-warning, #faad14)',
    danger: 'var(--color-danger, #ff4d4f)',
    info: 'var(--color-info, #1890ff)'
  }
  return tokenMap[props.color] || props.color
})

const points = computed(() => {
  const values = props.data.length > 0 ? props.data : [0]
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const usableW = width - padding * 2
  const usableH = props.height - padding * 2

  return values.map((val, idx) => {
    const x =
      values.length === 1 ? padding + usableW / 2 : padding + (idx / (values.length - 1)) * usableW
    const y = padding + usableH - ((val - min) / range) * usableH
    return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)), val }
  })
})

const linePath = computed(() => {
  const pts = points.value
  if (pts.length === 0) return ''
  if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`

  if (!props.smooth) {
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  }

  let d = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i]
    const p1 = pts[i + 1]
    const cx = Number(((p0.x + p1.x) / 2).toFixed(2))
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`
  }
  return d
})

const areaPath = computed(() => {
  const pts = points.value
  if (pts.length === 0 || !linePath.value) return ''
  const bottom = props.height - padding
  return `${linePath.value} L ${pts[pts.length - 1].x} ${bottom} L ${pts[0].x} ${bottom} Z`
})

const bars = computed(() => {
  const values = props.data.length > 0 ? props.data : [0]
  const min = Math.min(...values, 0)
  const max = Math.max(...values)
  const range = max - min || 1
  const usableW = width - padding * 2
  const usableH = props.height - padding * 2
  const gap = 3
  const barW = Math.max(2, (usableW - gap * (values.length - 1)) / values.length)

  return values.map((val, idx) => {
    const h = Math.max(2, ((val - min) / range) * usableH)
    const x = padding + idx * (barW + gap)
    const y = padding + usableH - h
    return {
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      w: Number(barW.toFixed(2)),
      h: Number(h.toFixed(2)),
      val
    }
  })
})

const activePoint = computed(() => {
  if (hoveredIndex.value === null) return points.value[points.value.length - 1]
  return points.value[hoveredIndex.value] ?? points.value[points.value.length - 1]
})

const handleMouseMove = (e: MouseEvent) => {
  if (props.data.length <= 1) return
  const target = e.currentTarget as SVGSVGElement | null
  if (!target) return
  const rect = target.getBoundingClientRect()
  if (!rect.width) return
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
  hoveredIndex.value = Math.round(ratio * (props.data.length - 1))
}

const handleMouseLeave = () => {
  hoveredIndex.value = null
}
</script>

<template>
  <div class="w-sparkline" :style="{ height: `${height}px` }">
    <svg
      class="w-sparkline__svg"
      :viewBox="`0 0 ${width} ${height}`"
      preserveAspectRatio="none"
      role="img"
      :aria-label="ariaLabel"
      @mousemove="handleMouseMove"
      @mouseleave="handleMouseLeave"
    >
      <defs>
        <linearGradient :id="gradientId" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" :stop-color="resolvedColor" stop-opacity="0.34" />
          <stop offset="100%" :stop-color="resolvedColor" stop-opacity="0.02" />
        </linearGradient>
      </defs>

      <template v-if="type === 'bar'">
        <rect
          v-for="(bar, idx) in bars"
          :key="idx"
          class="w-sparkline__bar"
          :x="bar.x"
          :y="bar.y"
          :width="bar.w"
          :height="bar.h"
          :rx="2"
          :fill="resolvedColor"
          :fill-opacity="hoveredIndex === null || hoveredIndex === idx ? 0.88 : 0.35"
        />
      </template>

      <template v-else>
        <path
          v-if="type === 'area' && areaPath"
          class="w-sparkline__area"
          :d="areaPath"
          :fill="`url(#${gradientId})`"
        />
        <path
          v-if="linePath"
          class="w-sparkline__line"
          :d="linePath"
          fill="none"
          :stroke="resolvedColor"
          :stroke-width="strokeWidth"
          stroke-linecap="round"
          stroke-linejoin="round"
          vector-effect="non-scaling-stroke"
        />
        <circle
          v-if="showDot && activePoint"
          class="w-sparkline__dot"
          :cx="activePoint.x"
          :cy="activePoint.y"
          r="3.2"
          :fill="resolvedColor"
        />
      </template>
    </svg>
  </div>
</template>

<style lang="scss" src="./sparkline.scss" />
