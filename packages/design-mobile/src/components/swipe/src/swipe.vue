<template>
  <div ref="rootRef" class="wm-swipe" @touchstart.passive="onTouchStart" @touchend="onTouchEnd">
    <div class="wm-swipe__track" :style="{ transform: `translate3d(-${active * 100}%, 0, 0)` }">
      <slot></slot>
    </div>
    <div v-if="showIndicators && count > 1" class="wm-swipe__indicators">
      <button
        v-for="idx in count"
        :key="idx"
        type="button"
        class="wm-swipe__indicator"
        :class="{ 'is-active': active === idx - 1 }"
        :aria-label="`第 ${idx} 页`"
        @click="swipeTo(idx - 1)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { wmSwipeEmits, wmSwipeProps } from './interface'

defineOptions({ name: 'WmSwipe' })
const props = defineProps(wmSwipeProps)
const emit = defineEmits(wmSwipeEmits)

const rootRef = ref<HTMLElement>()
const active = ref(props.initialSwipe)
const count = ref(0)
let timer: ReturnType<typeof setInterval> | null = null
let startX = 0

const swipeTo = (idx: number) => {
  if (count.value <= 0) return
  const next = ((idx % count.value) + count.value) % count.value
  active.value = next
  emit('change', next)
}

const onTouchStart = (e: TouchEvent) => {
  startX = e.touches[0]?.clientX ?? 0
}

const onTouchEnd = (e: TouchEvent) => {
  const deltaX = (e.changedTouches[0]?.clientX ?? 0) - startX
  if (Math.abs(deltaX) > 40) {
    swipeTo(deltaX < 0 ? active.value + 1 : active.value - 1)
  }
}

onMounted(() => {
  count.value = rootRef.value?.querySelectorAll('.wm-swipe-item').length ?? 0
  if (props.autoplay > 0 && count.value > 1) {
    timer = setInterval(() => swipeTo(active.value + 1), props.autoplay)
  }
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

defineExpose({ swipeTo })
</script>

<style lang="scss" src="./swipe.scss" />
