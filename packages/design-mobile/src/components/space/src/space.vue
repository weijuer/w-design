<template>
  <div
    class="wm-space"
    :class="[
      `wm-space--${direction}`,
      {
        'is-wrap': wrap,
        'is-fill': fill
      }
    ]"
    :style="spaceStyle"
  >
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { wmSpaceProps } from './interface'

defineOptions({ name: 'WmSpace' })
const props = defineProps(wmSpaceProps)

const formatSize = (val: number | string) => {
  if (typeof val === 'number') return `${val}px`
  if (val === 'small') return '8px'
  if (val === 'normal') return '12px'
  if (val === 'large') return '16px'
  return val
}

const spaceStyle = computed(() => {
  const gap = Array.isArray(props.size)
    ? `${formatSize(props.size[1] ?? 8)} ${formatSize(props.size[0] ?? 8)}`
    : formatSize(props.size)
  return {
    gap,
    alignItems: props.direction === 'horizontal' ? props.align : undefined
  }
})
</script>

<style lang="scss" src="./space.scss" />
