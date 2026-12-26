<template>
  <button
    type="button"
    class="wm-action-bar-button"
    :class="[`wm-action-bar-button--${type}`, { 'is-disabled': disabled }]"
    :disabled="disabled || loading"
    @click="emit('click', $event)"
  >
    <slot>{{ text }}</slot>
  </button>
</template>

<script setup lang="ts">
import { wmActionBarButtonProps } from './interface'

defineOptions({ name: 'WmActionBarButton' })
defineProps(wmActionBarButtonProps)
const emit = defineEmits<{ (e: 'click', evt: MouseEvent): void }>()
</script>
