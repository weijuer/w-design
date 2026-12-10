<template>
  <ul class="w-timeline" :class="{ 'is-reverse': reverse }">
    <slot></slot>
  </ul>
</template>

<script setup lang="ts">
import { timelineProps } from './interface'

defineOptions({
  name: 'WTimeline'
})

defineProps(timelineProps)
</script>

<style lang="scss" src="./timeline.scss" />
