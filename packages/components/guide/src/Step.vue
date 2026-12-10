<script setup lang="ts">
import { computed, inject, nextTick, onMounted, ref, watch } from 'vue'
import { stepEmits, stepProps } from './interface'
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
watch(() => [props.header, props.content, guide?.active], measureStep)

const nextText = computed(() => (guide?.isLast ? '完成' : '下一步'))

const stepStyle = computed(() => {
  const rect = guide?.targetRect
  if (!rect || typeof window === 'undefined') return undefined

  const gap = 14
  const pad = 12
  const { width: sw, height: sh } = stepSize.value
  const dir = props.direction || 'bottom'

  let top = rect.top + rect.height + gap
  let left = rect.left

  if (dir === 'top') {
    top = rect.top - sh - gap
  } else if (dir === 'left') {
    top = rect.top
    left = rect.left - sw - gap
  } else if (dir === 'right') {
    top = rect.top
    left = rect.left + rect.width + gap
  }

  const maxLeft = Math.max(pad, window.innerWidth - sw - pad)
  const maxTop = Math.max(pad, window.innerHeight - sh - pad)

  return {
    top: `${Math.min(Math.max(pad, top), maxTop)}px`,
    left: `${Math.min(Math.max(pad, left), maxLeft)}px`
  }
})
</script>

<template>
  <div ref="stepRef" class="w-step" :class="[direction]" :style="stepStyle">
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
