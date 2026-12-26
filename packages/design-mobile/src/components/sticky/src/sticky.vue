<template>
  <div class="wm-sticky" :style="stickyStyle">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { wmStickyProps } from './interface'

defineOptions({ name: 'WmSticky' })
const props = defineProps(wmStickyProps)

const stickyStyle = computed(() => ({
  position: 'sticky' as const,
  top: typeof props.offsetTop === 'number' ? `${props.offsetTop}px` : props.offsetTop,
  zIndex: props.zIndex
}))
</script>

<style lang="scss" src="./sticky.scss" />
