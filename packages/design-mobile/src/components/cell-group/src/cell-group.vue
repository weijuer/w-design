<template>
  <div class="wm-cell-group-wrap">
    <div v-if="title || $slots.title" class="wm-cell-group__title">
      <slot name="title">{{ title }}</slot>
    </div>
    <div class="wm-cell-group" :class="{ 'is-inset': inset, 'has-border': border }">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { wmCellGroupProps } from './interface'

defineOptions({ name: 'WmCellGroup' })
defineProps(wmCellGroupProps)
</script>

<style lang="scss" src="./cell-group.scss" />
