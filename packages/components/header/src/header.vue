<template>
  <header class="w-header" :style="{ '--w-header-height': height }">
    <slot></slot>
  </header>
</template>

<script>
export default {
  name: 'WHeader'
}
</script>

<script setup>
defineProps({
  height: {
    type: String,
    default: null
  }
})
</script>

<style lang="scss">
.w-header {
  --w-header-height: 64px;
  height: var(--w-header-height);
  padding: 0 40px;
  line-height: 64px;
  background: var(--w-bg-color, #ffffff);
  color: var(--w-text-color, #1f2937);
}
</style>
