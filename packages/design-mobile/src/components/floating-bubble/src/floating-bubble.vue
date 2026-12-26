<template>
  <button
    type="button"
    class="wm-floating-bubble"
    :class="{ 'is-glass': glass }"
    :style="bubbleStyle"
    aria-label="浮动气泡"
    @touchstart.passive="onTouchStart"
    @touchmove.passive="onTouchMove"
    @touchend="onTouchEnd"
    @click="emit('click', $event)"
  >
    <slot>
      <wm-icon :name="icon" />
    </slot>
  </button>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import WmIcon from '../../icon'
import { wmFloatingBubbleEmits, wmFloatingBubbleProps } from './interface'

defineOptions({ name: 'WmFloatingBubble' })
const props = defineProps(wmFloatingBubbleProps)
const emit = defineEmits(wmFloatingBubbleEmits)

const pos = ref({ x: 0, y: 0 })
let startX = 0
let startY = 0
let originX = 0
let originY = 0

const bubbleStyle = computed(() => ({
  right: `${props.gap}px`,
  bottom: `calc(${props.gap + 60}px + var(--wm-safe-bottom, 0px))`,
  transform: `translate3d(${pos.value.x}px, ${pos.value.y}px, 0)`
}))

const onTouchStart = (e: TouchEvent) => {
  startX = e.touches[0]?.clientX ?? 0
  startY = e.touches[0]?.clientY ?? 0
  originX = pos.value.x
  originY = pos.value.y
}

const onTouchMove = (e: TouchEvent) => {
  if (props.axis === 'lock') return
  const dx = (e.touches[0]?.clientX ?? 0) - startX
  const dy = (e.touches[0]?.clientY ?? 0) - startY
  pos.value = {
    x: props.axis === 'x' || props.axis === 'xy' ? originX + dx : originX,
    y: props.axis === 'y' || props.axis === 'xy' ? originY + dy : originY
  }
}

const onTouchEnd = () => {
  if (props.magnetic === 'x') {
    pos.value = { ...pos.value, x: 0 }
  }
}
</script>

<style lang="scss" src="./floating-bubble.scss" />
