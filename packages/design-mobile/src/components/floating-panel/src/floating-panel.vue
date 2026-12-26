<template>
  <div
    class="wm-floating-panel"
    :class="{ 'is-glass': glass, 'is-dragging': dragging }"
    :style="{ height: `${currentHeight}px` }"
  >
    <div
      class="wm-floating-panel__header"
      @touchstart.passive="onTouchStart"
      @touchmove.prevent="onTouchMove"
      @touchend="onTouchEnd"
    >
      <div class="wm-floating-panel__bar" />
    </div>
    <div class="wm-floating-panel__content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { wmFloatingPanelEmits, wmFloatingPanelProps } from './interface'

defineOptions({ name: 'WmFloatingPanel' })
const props = defineProps(wmFloatingPanelProps)
const emit = defineEmits(wmFloatingPanelEmits)

const sortedAnchors = computed(() => [...props.anchors].sort((a, b) => a - b))
const minAnchor = computed(() => sortedAnchors.value[0] ?? 100)
const maxAnchor = computed(() => sortedAnchors.value[sortedAnchors.value.length - 1] ?? 420)

const currentHeight = ref(props.height)
const dragging = ref(false)
let startY = 0
let startHeight = 0

watch(
  () => props.height,
  val => {
    currentHeight.value = val
  }
)

const onTouchStart = (e: TouchEvent) => {
  startY = e.touches[0].clientY
  startHeight = currentHeight.value
  dragging.value = true
}

const onTouchMove = (e: TouchEvent) => {
  if (!dragging.value) return
  const deltaY = startY - e.touches[0].clientY
  currentHeight.value = Math.max(minAnchor.value, Math.min(maxAnchor.value, startHeight + deltaY))
}

const onTouchEnd = () => {
  dragging.value = false
  const nearest = sortedAnchors.value.reduce((prev, curr) =>
    Math.abs(curr - currentHeight.value) < Math.abs(prev - currentHeight.value) ? curr : prev
  )
  currentHeight.value = nearest
  emit('update:height', nearest)
  emit('heightChange', { height: nearest })
}
</script>

<style lang="scss" src="./floating-panel.scss" />
