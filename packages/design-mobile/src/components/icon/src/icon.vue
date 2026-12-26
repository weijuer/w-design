<template>
  <i class="wm-icon" :style="iconStyle" role="img" :aria-label="name">
    <component :is="iconComp" v-if="iconComp" />
    <slot v-else></slot>
  </i>
</template>

<script setup lang="ts">
import { type Component, computed } from 'vue'
import * as Icons from '@w-design/icons'
import { wmIconProps } from './interface'

defineOptions({ name: 'WmIcon' })

const props = defineProps(wmIconProps)

const iconMap = Icons as unknown as Record<string, Component>

const iconComp = computed(() => {
  const pascal = props.name
    .split(/[-_]/)
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
  return iconMap[pascal] || iconMap[props.name] || null
})

const iconStyle = computed(() => {
  const style: Record<string, string> = {}
  if (props.size !== undefined) {
    style.fontSize = typeof props.size === 'number' ? `${props.size}px` : props.size
  }
  if (props.color) {
    style.color = props.color
  }
  return style
})
</script>

<style lang="scss" src="./icon.scss" />
