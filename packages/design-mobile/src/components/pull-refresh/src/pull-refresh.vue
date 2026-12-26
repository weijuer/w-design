<template>
  <div
    class="wm-pull-refresh"
    @touchstart.passive="onTouchStart"
    @touchmove.passive="onTouchMove"
    @touchend="onTouchEnd"
  >
    <div
      class="wm-pull-refresh__track"
      :style="{
        transform: distance ? `translate3d(0, ${distance}px, 0)` : undefined,
        transitionDuration: touching ? '0ms' : '300ms'
      }"
    >
      <div class="wm-pull-refresh__head" :style="{ height: `${headHeight}px` }">
        <wm-loading v-if="modelValue" size="16">{{ loadingText }}</wm-loading>
        <span v-else>{{ distance >= headHeight ? loosingText : pullingText }}</span>
      </div>
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import WmLoading from '../../loading'
import { wmPullRefreshEmits, wmPullRefreshProps } from './interface'

defineOptions({ name: 'WmPullRefresh' })
const props = defineProps(wmPullRefreshProps)
const emit = defineEmits(wmPullRefreshEmits)

const distance = ref(0)
const touching = ref(false)
let startY = 0

watch(
  () => props.modelValue,
  loading => {
    distance.value = loading ? props.headHeight : 0
  }
)

const onTouchStart = (e: TouchEvent) => {
  if (props.disabled || props.modelValue) return
  touching.value = true
  startY = e.touches[0]?.clientY ?? 0
}

const onTouchMove = (e: TouchEvent) => {
  if (!touching.value || props.disabled || props.modelValue) return
  const deltaY = (e.touches[0]?.clientY ?? 0) - startY
  if (deltaY > 0) {
    distance.value = Math.min(props.headHeight * 1.6, deltaY * 0.5)
  }
}

const onTouchEnd = () => {
  if (!touching.value) return
  touching.value = false
  if (distance.value >= props.headHeight) {
    distance.value = props.headHeight
    emit('update:modelValue', true)
    emit('refresh')
  } else {
    distance.value = 0
  }
}
</script>

<style lang="scss" src="./pull-refresh.scss" />
