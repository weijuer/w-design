<template>
  <div class="w-descriptions-item" :style="span > 1 ? { gridColumn: `span ${span}` } : undefined">
    <span v-if="label || $slots.label" class="w-descriptions-item__label">
      <slot name="label">{{ label }}</slot>
    </span>
    <span class="w-descriptions-item__content">
      <slot></slot>
    </span>
  </div>
</template>

<script setup lang="ts">
import { descriptionsItemProps } from './interface'

defineOptions({
  name: 'WDescriptionsItem'
})

defineProps(descriptionsItemProps)
</script>
