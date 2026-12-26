<template>
  <div
    class="wm-divider"
    :class="[
      `wm-divider--${contentPosition}`,
      { 'is-dashed': dashed, 'is-hairline': hairline, 'has-content': Boolean($slots.default) }
    ]"
    role="separator"
  >
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { wmDividerProps } from './interface'

defineOptions({ name: 'WmDivider' })
defineProps(wmDividerProps)
</script>

<style lang="scss" src="./divider.scss" />
