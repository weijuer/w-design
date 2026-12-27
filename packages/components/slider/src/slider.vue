<template>
  <div
    class="w-slider"
    :class="[
      `w-slider--${orientation}`,
      `w-slider--size-${size}`,
      `w-slider--${color}`,
      { 'is-disabled': disabled, 'is-glass': glass, 'has-marks': normalizedMarks.length > 0 }
    ]"
  >
    <div v-if="label || $slots.label || showValue || $slots.output" class="w-slider__header">
      <span v-if="label || $slots.label" class="w-slider__label">
        <slot name="label">{{ label }}</slot>
      </span>
      <output v-if="showValue || $slots.output" class="w-slider__output">
        <slot name="output" :value="modelValue">{{ formattedOutput }}</slot>
      </output>
    </div>

    <div
      ref="trackRef"
      class="w-slider__track-wrap"
      :style="orientation === 'vertical' ? { height: `${verticalHeight}px` } : undefined"
      @pointerdown="onTrackPointerDown"
    >
      <div class="w-slider__track">
        <div class="w-slider__fill" :style="fillStyle" />

        <span
          v-for="tick in stepTicks"
          :key="`tick-${tick.value}`"
          class="w-slider__tick"
          :class="{ 'is-active': tick.active }"
          :style="posStyle(tick.percent)"
        />

        <div
          v-for="(val, idx) in thumbs"
          :key="`thumb-${idx}`"
          role="slider"
          class="w-slider__thumb"
          :class="{ 'is-dragging': activeThumb === idx }"
          :tabindex="disabled ? -1 : 0"
          :aria-label="label || (isRange ? (idx === 0 ? '最小值' : '最大值') : '滑块')"
          :aria-valuemin="min"
          :aria-valuemax="max"
          :aria-valuenow="val"
          :aria-valuetext="formatSingle(val)"
          :aria-orientation="orientation"
          :aria-disabled="disabled"
          :style="posStyle(valueToPercent(val))"
          @pointerdown.stop="onThumbPointerDown($event, idx)"
          @keydown="onThumbKeydown($event, idx)"
        >
          <span
            v-if="showTooltip"
            class="w-slider__tooltip"
            :class="{ 'is-visible': activeThumb === idx }"
          >
            {{ formatSingle(val) }}
          </span>
        </div>

        <div v-if="normalizedMarks.length" class="w-slider__marks">
          <button
            v-for="mark in normalizedMarks"
            :key="`mark-${mark.value}`"
            type="button"
            class="w-slider__mark"
            :class="{ 'is-active': isMarkActive(mark.value) }"
            :style="posStyle(valueToPercent(mark.value))"
            :disabled="disabled"
            @pointerdown.stop
            @click="onMarkClick(mark.value)"
          >
            <span class="w-slider__mark-dot" />
            <span
              v-if="mark.label !== undefined"
              class="w-slider__mark-label"
              :class="{
                'is-start': valueToPercent(mark.value) <= 2,
                'is-end': valueToPercent(mark.value) >= 98
              }"
            >
              {{ mark.label }}
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { type SliderMark, type SliderValue, sliderEmits, sliderProps } from './interface'

defineOptions({ name: 'WSlider' })

const props = defineProps(sliderProps)
const emit = defineEmits(sliderEmits)

const trackRef = ref<HTMLElement | null>(null)
const activeThumb = ref<number | null>(null)

const isRange = computed(() => Array.isArray(props.modelValue))

const thumbs = computed<number[]>(() => {
  if (Array.isArray(props.modelValue)) {
    const a = clampVal(props.modelValue[0] ?? props.min)
    const b = clampVal(props.modelValue[1] ?? props.max)
    return a <= b ? [a, b] : [b, a]
  }
  return [clampVal(props.modelValue)]
})

function clampVal(val: number) {
  const clamped = Math.min(props.max, Math.max(props.min, val))
  if (props.step <= 0) return clamped
  const steps = Math.round((clamped - props.min) / props.step)
  const snapped = props.min + steps * props.step
  const decimals = (props.step.toString().split('.')[1] || '').length
  return Number(Math.min(props.max, Math.max(props.min, snapped)).toFixed(decimals))
}

const valueToPercent = (val: number) => {
  const span = props.max - props.min
  if (span <= 0) return 0
  return Math.min(100, Math.max(0, ((val - props.min) / span) * 100))
}

const posStyle = (pct: number) =>
  props.orientation === 'vertical' ? { bottom: `${pct}%` } : { left: `${pct}%` }

const fillStyle = computed(() => {
  const start = isRange.value ? valueToPercent(thumbs.value[0]) : 0
  const end = isRange.value ? valueToPercent(thumbs.value[1]) : valueToPercent(thumbs.value[0])
  const sizePct = Math.max(0, end - start)
  return props.orientation === 'vertical'
    ? { bottom: `${start}%`, height: `${sizePct}%` }
    : { left: `${start}%`, width: `${sizePct}%` }
})

const formatSingle = (val: number) => {
  if (props.formatValue) return props.formatValue(val)
  return String(val)
}

const formattedOutput = computed(() => {
  if (props.formatValue) return props.formatValue(props.modelValue)
  if (isRange.value) return `${thumbs.value[0]} - ${thumbs.value[1]}`
  return String(thumbs.value[0])
})

const normalizedMarks = computed<SliderMark[]>(() =>
  props.marks.map(m => (typeof m === 'number' ? { value: m, label: String(m) } : m))
)

const isMarkActive = (val: number) => {
  if (isRange.value) return val >= thumbs.value[0] && val <= thumbs.value[1]
  return val <= thumbs.value[0]
}

const stepTicks = computed(() => {
  if (!props.showSteps || props.step <= 0) return []
  const count = Math.floor((props.max - props.min) / props.step)
  if (count <= 0 || count > 50) return []
  return Array.from({ length: count + 1 }, (_, i) => {
    const val = clampVal(props.min + i * props.step)
    return {
      value: val,
      percent: valueToPercent(val),
      active: isMarkActive(val)
    }
  })
})

const emitValue = (nextThumbs: number[], isCommit = false) => {
  const payload: SliderValue = isRange.value
    ? ([nextThumbs[0], nextThumbs[1]] as [number, number])
    : nextThumbs[0]
  emit('update:modelValue', payload)
  if (isCommit) emit('change', payload)
}

const updateThumbAt = (idx: number, rawVal: number, isCommit = false) => {
  const snapped = clampVal(rawVal)
  if (!isRange.value) {
    emitValue([snapped], isCommit)
    return
  }
  const next = [...thumbs.value]
  if (idx === 0) {
    next[0] = Math.min(snapped, next[1])
  } else {
    next[1] = Math.max(snapped, next[0])
  }
  emitValue(next, isCommit)
}

const clientPosToValue = (clientX: number, clientY: number) => {
  const el = trackRef.value
  if (!el) return props.min
  const rect = el.getBoundingClientRect()
  const ratio =
    props.orientation === 'vertical'
      ? 1 - (clientY - rect.top) / Math.max(1, rect.height)
      : (clientX - rect.left) / Math.max(1, rect.width)
  const clampedRatio = Math.min(1, Math.max(0, ratio))
  return clampVal(props.min + clampedRatio * (props.max - props.min))
}

const onWindowPointerMove = (e: PointerEvent) => {
  if (activeThumb.value === null || props.disabled) return
  updateThumbAt(activeThumb.value, clientPosToValue(e.clientX, e.clientY), false)
}

const cleanupListeners = () => {
  if (typeof window === 'undefined') return
  window.removeEventListener('pointermove', onWindowPointerMove)
  window.removeEventListener('pointerup', onWindowPointerUp)
}

function onWindowPointerUp(e: PointerEvent) {
  if (activeThumb.value !== null && !props.disabled) {
    updateThumbAt(activeThumb.value, clientPosToValue(e.clientX, e.clientY), true)
  }
  activeThumb.value = null
  cleanupListeners()
}

const startDrag = (idx: number) => {
  activeThumb.value = idx
  if (typeof window !== 'undefined') {
    window.addEventListener('pointermove', onWindowPointerMove)
    window.addEventListener('pointerup', onWindowPointerUp)
  }
}

const onThumbPointerDown = (e: PointerEvent, idx: number) => {
  if (props.disabled) return
  e.preventDefault()
  startDrag(idx)
}

const onTrackPointerDown = (e: PointerEvent) => {
  if (props.disabled) return
  const val = clientPosToValue(e.clientX, e.clientY)
  let targetIdx = 0
  if (isRange.value) {
    const d0 = Math.abs(val - thumbs.value[0])
    const d1 = Math.abs(val - thumbs.value[1])
    targetIdx = d0 <= d1 ? 0 : 1
  }
  updateThumbAt(targetIdx, val, false)
  startDrag(targetIdx)
}

const onMarkClick = (val: number) => {
  if (props.disabled) return
  let targetIdx = 0
  if (isRange.value) {
    const d0 = Math.abs(val - thumbs.value[0])
    const d1 = Math.abs(val - thumbs.value[1])
    targetIdx = d0 <= d1 ? 0 : 1
  }
  updateThumbAt(targetIdx, val, true)
}

const onThumbKeydown = (e: KeyboardEvent, idx: number) => {
  if (props.disabled) return
  const step = props.step || 1
  const current = thumbs.value[idx]
  let next: number | null = null

  if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = current + step
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = current - step
  else if (e.key === 'PageUp') next = current + step * 10
  else if (e.key === 'PageDown') next = current - step * 10
  else if (e.key === 'Home') next = props.min
  else if (e.key === 'End') next = props.max

  if (next !== null) {
    e.preventDefault()
    updateThumbAt(idx, next, true)
  }
}

onBeforeUnmount(cleanupListeners)
</script>

<style lang="scss" src="./slider.scss" />
