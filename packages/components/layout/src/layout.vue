<template>
  <section :class="['w-layout', { 'w-layout--has-aside': hasAside, 'is-full-height': fullHeight }]">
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
  },
  fullHeight: {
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
  min-width: 0;
  min-height: 100%;
  background: var(--w-bg-page, var(--color-bg-dark, #f0f2f5));

  &.is-full-height {
    height: 100%;
    min-height: 0;
    overflow: hidden;
  }

  &--has-aside,
  &:has(> .w-aside) {
    flex-direction: row;
  }
}
</style>
