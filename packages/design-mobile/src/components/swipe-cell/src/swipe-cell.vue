<template>
  <div class="wm-swipe-cell" @touchstart.passive="onTouchStart" @touchend="onTouchEnd">
    <div class="wm-swipe-cell__wrapper" :style="{ transform: `translate3d(${offset}px, 0, 0)` }">
      <div class="wm-swipe-cell__content" @click="offset = 0">
        <slot></slot>
      </div>
      <div v-if="$slots.right" class="wm-swipe-cell__right" :style="{ width: `${rightWidth}px` }">
        <slot name="right"></slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { wmSwipeCellProps } from './interface'

defineOptions({ name: 'WmSwipeCell' })
const props = defineProps(wmSwipeCellProps)
const offset = ref(0)
let startX = 0

const onTouchStart = (e: TouchEvent) => {
  if (props.disabled) return
  startX = e.touches[0]?.clientX ?? 0
}

const onTouchEnd = (e: TouchEvent) => {
  if (props.disabled) return
  const deltaX = (e.changedTouches[0]?.clientX ?? 0) - startX
  if (deltaX < -30) {
    offset.value = -props.rightWidth
  } else if (deltaX > 20) {
    offset.value = 0
  }
}

defineExpose({
  open: () => {
    offset.value = -props.rightWidth
  },
  close: () => {
    offset.value = 0
  }
})
</script>

<style lang="scss" src="./swipe-cell.scss" />
