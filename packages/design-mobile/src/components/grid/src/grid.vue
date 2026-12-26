<template>
  <div
    class="wm-grid"
    :class="{ 'has-border': border, 'is-square': square }"
    :style="{
      gridTemplateColumns: `repeat(${columnNum}, minmax(0, 1fr))`,
      gap: gutter ? `${gutter}px` : undefined
    }"
  >
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { wmGridProps } from './interface'

defineOptions({ name: 'WmGrid' })
defineProps(wmGridProps)
</script>

<style lang="scss" src="./grid.scss" />
