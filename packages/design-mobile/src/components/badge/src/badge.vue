<template>
  <div class="wm-badge-wrapper">
    <slot></slot>
    <sup
      v-if="hasContent"
      class="wm-badge"
      :class="{ 'is-dot': dot, 'is-fixed': Boolean($slots.default) }"
      :style="color ? { backgroundColor: color } : undefined"
    >
      <template v-if="!dot">{{ displayValue }}</template>
    </sup>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { wmBadgeProps } from './interface'

defineOptions({ name: 'WmBadge' })
const props = defineProps(wmBadgeProps)

const hasContent = computed(() => {
  if (props.dot) return true
  if (props.content === undefined || props.content === '') return false
  if (Number(props.content) === 0 && !props.showZero) return false
  return true
})

const displayValue = computed(() => {
  if (typeof props.content === 'number' && props.max > 0 && props.content > props.max) {
    return `${props.max}+`
  }
  return props.content
})
</script>

<style lang="scss" src="./badge.scss" />
