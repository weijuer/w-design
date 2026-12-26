<template>
  <span
    v-if="show"
    class="wm-tag"
    :class="[
      `wm-tag--${type}`,
      `wm-tag--${size}`,
      { 'is-plain': plain, 'is-round': round, 'is-mark': mark }
    ]"
  >
    <slot></slot>
    <button
      v-if="closeable"
      type="button"
      class="wm-tag__close"
      aria-label="关闭标签"
      @click.stop="emit('close', $event)"
    >
      ×
    </button>
  </span>
</template>

<script setup lang="ts">
import { wmTagEmits, wmTagProps } from './interface'

defineOptions({ name: 'WmTag' })
defineProps(wmTagProps)
const emit = defineEmits(wmTagEmits)
</script>

<style lang="scss" src="./tag.scss" />
