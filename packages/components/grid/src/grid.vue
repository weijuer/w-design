<template>
  <div class="w-grid" :class="gridClass" :style="gridStyle">
    <slot></slot>
  </div>
</template>

<script lang="ts">
export default {
  name: 'WGrid'
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { gridProps } from './interface'

const props = defineProps(gridProps)

const gridClass = computed(() => [{ 'w-grid-auto': props.auto }])

const gridStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.columns !== undefined) {
    style.gridTemplateColumns = `repeat(${props.columns}, minmax(0, 1fr))`
  }
  if (props.gap !== undefined) {
    style.gap = typeof props.gap === 'number' ? `${props.gap}px` : String(props.gap)
  }
  return style
})
</script>

<style lang="scss" src="./gird.scss" />
