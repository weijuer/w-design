<template>
  <div
    class="wm-loading"
    :class="{ 'is-vertical': vertical }"
    :style="color ? { color } : undefined"
    role="status"
    aria-busy="true"
  >
    <span
      class="wm-loading__spinner"
      :class="`wm-loading__spinner--${type}`"
      :style="spinnerStyle"
    />
    <span v-if="$slots.default" class="wm-loading__text">
      <slot></slot>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { wmLoadingProps } from './interface'

defineOptions({ name: 'WmLoading' })
const props = defineProps(wmLoadingProps)

const spinnerStyle = computed(() => {
  const s = typeof props.size === 'number' ? `${props.size}px` : props.size
  return { width: s, height: s }
})
</script>

<style lang="scss" src="./loading.scss" />
