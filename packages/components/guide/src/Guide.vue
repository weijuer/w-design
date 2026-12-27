<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, provide, reactive, ref, watch } from 'vue'
import Step from './Step.vue'

defineOptions({
  name: 'WGuide'
})

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  steps: {
    type: Array as () => Array<Record<string, any>>,
    default: () => []
  },
  mask: {
    type: Boolean,
    default: true
  },
  direction: {
    type: String,
    validator(value: string) {
      return ['bottom', 'top', 'left', 'right'].includes(value)
    },
    default: 'bottom'
  }
})

const emit = defineEmits(['update:modelValue', 'close', 'finish', 'change'])

const anchorRef = ref<HTMLElement | null>(null)
const targetRect = ref<{ top: number; left: number; width: number; height: number } | null>(null)
let prevHighlightedEl: Element | null = null

export type Guide = {
  active: number
  total: number
  isFirst: boolean
  isLast: boolean
  step: any
  targetRect: { top: number; left: number; width: number; height: number } | null
}

const state: Guide = reactive({
  active: 0,
  total: computed(() => props.steps.length),
  isFirst: computed(() => state.active === 0),
  isLast: computed(() => state.active >= props.steps.length - 1),
  step: computed(() => props.steps[state.active]),
  targetRect: computed(() => targetRect.value)
})

const teleportTarget = computed<string | ShadowRoot>(() => {
  if (typeof document === 'undefined') return 'body'
  const root = anchorRef.value?.getRootNode?.()
  if (root && typeof ShadowRoot !== 'undefined' && root instanceof ShadowRoot) {
    return root
  }
  return 'body'
})

const findTarget = (target: unknown): Element | null => {
  if (typeof document === 'undefined' || !target) return null
  if (typeof HTMLElement !== 'undefined' && target instanceof HTMLElement) return target
  if (typeof target === 'function') return (target as () => Element | null)()
  if (typeof target === 'string') {
    const root = anchorRef.value?.getRootNode?.() as ParentNode | undefined
    return root?.querySelector?.(target) ?? document.querySelector(target)
  }
  return null
}

const clearHighlight = () => {
  if (prevHighlightedEl) {
    prevHighlightedEl.removeAttribute('data-target-highlighted')
    prevHighlightedEl = null
  }
}

const updateTargetRect = (scrollIntoViewIfNeeded = false) => {
  if (!props.modelValue || !state.step?.target) {
    targetRect.value = null
    clearHighlight()
    return
  }

  const targetEl = findTarget(state.step.target)
  if (!targetEl) {
    targetRect.value = null
    clearHighlight()
    return
  }

  if (prevHighlightedEl && prevHighlightedEl !== targetEl) {
    prevHighlightedEl.removeAttribute('data-target-highlighted')
  }
  targetEl.setAttribute('data-target-highlighted', '')
  prevHighlightedEl = targetEl

  let rect = targetEl.getBoundingClientRect()
  if (
    scrollIntoViewIfNeeded &&
    typeof window !== 'undefined' &&
    (rect.top < 0 ||
      rect.bottom > window.innerHeight ||
      rect.left < 0 ||
      rect.right > window.innerWidth)
  ) {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    targetEl.scrollIntoView?.({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'center',
      inline: 'nearest'
    })
    rect = targetEl.getBoundingClientRect()
  }

  targetRect.value = {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height
  }
}

const targetStyle = computed(() => {
  if (!targetRect.value) return undefined
  const pad = 6
  return {
    top: `${targetRect.value.top - pad}px`,
    left: `${targetRect.value.left - pad}px`,
    width: `${targetRect.value.width + pad * 2}px`,
    height: `${targetRect.value.height + pad * 2}px`
  }
})

const next = () => {
  if (state.active >= props.steps.length - 1) {
    emit('update:modelValue', false)
    emit('finish')
  } else {
    state.active++
    emit('change', state.active)
  }
}

const prev = () => {
  if (state.active === 0) return
  state.active--
  emit('change', state.active)
}

const skip = () => {
  emit('update:modelValue', false)
  emit('close')
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.modelValue) {
    skip()
  }
}

const onViewportChange = () => updateTargetRect(false)

watch(
  () => props.modelValue,
  async val => {
    if (val) {
      state.active = 0
      await nextTick()
      updateTargetRect(true)
      if (typeof window !== 'undefined') {
        window.addEventListener('scroll', onViewportChange, true)
        window.addEventListener('resize', onViewportChange)
        window.addEventListener('keydown', onKeydown)
      }
    } else {
      targetRect.value = null
      clearHighlight()
      if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', onViewportChange, true)
        window.removeEventListener('resize', onViewportChange)
        window.removeEventListener('keydown', onKeydown)
      }
    }
  }
)

watch(
  () => state.active,
  async () => {
    await nextTick()
    updateTargetRect(true)
  }
)

onBeforeUnmount(() => {
  clearHighlight()
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', onViewportChange, true)
    window.removeEventListener('resize', onViewportChange)
    window.removeEventListener('keydown', onKeydown)
  }
})

provide('guide', state)
</script>

<template>
  <span ref="anchorRef" style="display: none" aria-hidden="true" />
  <Teleport :to="teleportTarget">
    <section v-if="props.modelValue" class="w-guide" role="dialog" aria-modal="true">
      <div
        v-if="mask"
        class="w-guide-overlay"
        :class="{ 'has-spotlight': Boolean(targetRect) }"
        @click="skip"
      />
      <div v-if="targetRect" class="w-guide-target" :style="targetStyle" />
      <div class="w-guide-step">
        <Transition name="fade">
          <Step
            v-if="state.step"
            v-bind="{ ...state.step, direction: state.step.direction || direction }"
            @skip="skip()"
            @next="next()"
            @prev="prev()"
          />
        </Transition>
      </div>
    </section>
  </Teleport>
</template>

<style lang="scss" src="./guide.scss" />
