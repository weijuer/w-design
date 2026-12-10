<template>
  <section :class="['w-layout', { 'w-layout--has-aside': hasAside }]">
    <slot></slot>
  </section>
</template>

<script>
export default {
  name: 'WLayout'
}
</script>

<script setup>
defineProps({
  hasAside: {
    type: Boolean,
    default: false
  }
})
</script>

<style lang="scss">
.w-layout {
  display: flex;
  flex: auto;
  flex-direction: column;
  width: 100%;
  min-height: 100%;
  background: var(--color-bg-dark, #f0f2f5);

  &--has-aside,
  &:has(> .w-aside) {
    flex-direction: row;
  }
}
</style>
