<script setup lang="ts">
import type { StatusProps } from './interface'

defineOptions({ name: 'WStatus' })

withDefaults(defineProps<StatusProps>(), {
  type: 'default',
  pulse: false,
  size: 'default'
})
</script>

<template>
  <span class="w-status" :class="[`w-status--${type}`, `w-status--${size}`, { 'is-pulse': pulse }]">
    <span class="w-status__dot" aria-hidden="true" />
    <span v-if="label || $slots.default" class="w-status__label">
      <slot>{{ label }}</slot>
    </span>
  </span>
</template>

<style lang="scss" src="./status.scss" />
