<template>
  <div class="wm-action-bar" :class="{ 'is-safe-bottom': safeAreaInsetBottom, 'is-glass': glass }">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { wmActionBarProps } from './interface'

defineOptions({ name: 'WmActionBar' })
defineProps(wmActionBarProps)
</script>

<style lang="scss" src="./action-bar.scss" />
