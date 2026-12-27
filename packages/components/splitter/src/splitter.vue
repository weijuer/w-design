<template>
  <div
    ref="rootRef"
    class="w-splitter"
    :class="[`w-splitter--${direction}`, { 'is-dragging': dragging, 'is-disabled': disabled }]"
  >
    <div class="w-splitter__pane is-first" :style="firstPaneStyle">
      <slot name="first" />
    </div>
    <div
      role="separator"
      :aria-orientation="direction"
      :aria-valuenow="ratio"
      :aria-valuemin="min"
      :aria-valuemax="max"
      tabindex="0"
      class="w-splitter__gutter"
      @pointerdown="onPointerDown"
      @keydown="onKeyDown"
    >
      <span class="w-splitter__handle" />
    </div>
    <div class="w-splitter__pane is-second">
      <slot name="second" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { splitterEmits, splitterProps } from './interface'

defineOptions({ name: 'WSplitter' })
const props = defineProps(splitterProps)
const emit = defineEmits(splitterEmits)

const rootRef = ref<HTMLElement | null>(null)
const ratio = ref(props.modelValue)
const dragging = ref(false)

watch(
  () => props.modelValue,
  val => {
    ratio.value = val
  }
)

const clamp = (val: number) => Math.max(props.min, Math.min(props.max, Math.round(val * 10) / 10))

const firstPaneStyle = computed(() => ({
  flexBasis: `${clamp(ratio.value)}%`
}))

const updateRatioFromEvent = (evt: PointerEvent) => {
  if (!rootRef.value) return
  const rect = rootRef.value.getBoundingClientRect()
  const raw =
    props.direction === 'horizontal'
      ? ((evt.clientX - rect.left) / Math.max(1, rect.width)) * 100
      : ((evt.clientY - rect.top) / Math.max(1, rect.height)) * 100
  const next = clamp(raw)
  ratio.value = next
  emit('update:modelValue', next)
  emit('change', next)
}

const onPointerMove = (evt: PointerEvent) => {
  if (!dragging.value) return
  updateRatioFromEvent(evt)
}

const stopDrag = () => {
  dragging.value = false
  if (typeof window !== 'undefined') {
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('pointerup', stopDrag)
  }
}

const onPointerDown = (evt: PointerEvent) => {
  if (props.disabled) return
  dragging.value = true
  updateRatioFromEvent(evt)
  if (typeof window !== 'undefined') {
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', stopDrag)
  }
}

const onKeyDown = (evt: KeyboardEvent) => {
  if (props.disabled) return
  const step = evt.shiftKey ? 5 : 2
  if (
    (props.direction === 'horizontal' && evt.key === 'ArrowLeft') ||
    (props.direction === 'vertical' && evt.key === 'ArrowUp')
  ) {
    evt.preventDefault()
    const next = clamp(ratio.value - step)
    ratio.value = next
    emit('update:modelValue', next)
    emit('change', next)
  } else if (
    (props.direction === 'horizontal' && evt.key === 'ArrowRight') ||
    (props.direction === 'vertical' && evt.key === 'ArrowDown')
  ) {
    evt.preventDefault()
    const next = clamp(ratio.value + step)
    ratio.value = next
    emit('update:modelValue', next)
    emit('change', next)
  }
}

onBeforeUnmount(stopDrag)
</script>

<style lang="scss" src="./splitter.scss" />
