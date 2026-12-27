<script setup lang="ts">
import { computed, inject, nextTick, onMounted, ref, watch } from 'vue'
import { type Direction, stepEmits, stepProps } from './interface'
import { useStep } from './useStep'

const props = defineProps(stepProps)
const emit = defineEmits(stepEmits)

const { next, prev, skip } = useStep(props, emit)

const guide: any = inject('guide', {
  active: 0,
  total: 1,
  isFirst: true,
  isLast: true,
  targetRect: null
})

const stepRef = ref<HTMLElement | null>(null)
const stepSize = ref({ width: 280, height: 140 })

const measureStep = async () => {
  await nextTick()
  if (stepRef.value) {
    const rect = stepRef.value.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) {
      stepSize.value = { width: rect.width, height: rect.height }
    }
  }
}

onMounted(measureStep)
watch(() => [props.header, props.content, guide?.active, guide?.targetRect], measureStep)

const nextText = computed(() => (guide?.isLast ? '完成' : '下一步'))

const placementOrder: Record<Direction, Direction[]> = {
  bottom: ['bottom', 'top', 'left', 'right'],
  top: ['top', 'bottom', 'left', 'right'],
  left: ['left', 'right', 'top', 'bottom'],
  right: ['right', 'left', 'top', 'bottom']
}

const calcOverlapArea = (
  a: { left: number; top: number; right: number; bottom: number },
  b: { left: number; top: number; right: number; bottom: number }
) => {
  const overlapX = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left))
  const overlapY = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top))
  return overlapX * overlapY
}

const placementResult = computed(() => {
  const rect = guide?.targetRect
  const preferred = (props.direction || 'bottom') as Direction
  if (!rect || typeof window === 'undefined') {
    return { direction: preferred, style: undefined }
  }

  const gap = 14
  const pad = 12
  const highlightPad = 6
  const { width: sw, height: sh } = stepSize.value
  const vw = window.innerWidth
  const vh = window.innerHeight

  const protectedBox = {
    left: rect.left - highlightPad,
    top: rect.top - highlightPad,
    right: rect.left + rect.width + highlightPad,
    bottom: rect.top + rect.height + highlightPad
  }

  const maxLeft = Math.max(pad, vw - sw - pad)
  const maxTop = Math.max(pad, vh - sh - pad)

  let best: {
    direction: Direction
    top: number
    left: number
    overlap: number
    shift: number
  } | null = null

  for (const dir of placementOrder[preferred] ?? placementOrder.bottom) {
    let rawTop = rect.top + rect.height + gap
    let rawLeft = rect.left + (rect.width - sw) / 2

    if (dir === 'top') {
      rawTop = rect.top - sh - gap
    } else if (dir === 'left') {
      rawTop = rect.top + (rect.height - sh) / 2
      rawLeft = rect.left - sw - gap
    } else if (dir === 'right') {
      rawTop = rect.top + (rect.height - sh) / 2
      rawLeft = rect.left + rect.width + gap
    }

    const clampedTop = Math.min(Math.max(pad, rawTop), maxTop)
    const clampedLeft = Math.min(Math.max(pad, rawLeft), maxLeft)
    const shift = Math.abs(clampedTop - rawTop) + Math.abs(clampedLeft - rawLeft)
    const overlap = calcOverlapArea(
      {
        left: clampedLeft,
        top: clampedTop,
        right: clampedLeft + sw,
        bottom: clampedTop + sh
      },
      protectedBox
    )

    if (overlap === 0 && shift === 0) {
      best = { direction: dir, top: clampedTop, left: clampedLeft, overlap, shift }
      break
    }

    if (!best || overlap < best.overlap || (overlap === best.overlap && shift < best.shift)) {
      best = { direction: dir, top: clampedTop, left: clampedLeft, overlap, shift }
    }
  }

  const chosen = best ?? { direction: preferred, top: pad, left: pad }
  return {
    direction: chosen.direction,
    style: {
      top: `${Math.round(chosen.top)}px`,
      left: `${Math.round(chosen.left)}px`
    }
  }
})
</script>

<template>
  <div
    ref="stepRef"
    class="w-step"
    :class="[placementResult.direction]"
    :style="placementResult.style"
  >
    <slot name="header">
      <div v-if="header" class="w-step__header">{{ header }}</div>
    </slot>
    <slot name="content">
      <div v-if="content" class="w-step__content">{{ content }}</div>
    </slot>

    <slot name="actions">
      <div class="w-step__footer">
        <span class="w-step__indicator">
          {{ (guide?.active ?? 0) + 1 }} / {{ guide?.total ?? 1 }}
        </span>
        <div class="w-step__actions">
          <button type="button" class="w-step__actions-btn" @click="skip($event)">跳过</button>
          <button
            v-if="!guide?.isFirst"
            type="button"
            class="w-step__actions-btn"
            @click="prev($event)"
          >
            上一步
          </button>
          <button type="button" class="w-step__actions-btn is-primary" @click="next($event)">
            {{ nextText }}
          </button>
        </div>
      </div>
    </slot>
  </div>
</template>
