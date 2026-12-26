<template>
  <aside class="w-aside" :style="{ '--w-aside-width': asideWith }">
    <slot></slot>
  </aside>
</template>

<script lang="ts">
export default {
  name: 'WAside'
}
</script>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  width: {
    type: [String, Number],
    default: 200
  }
})

const asideWith = computed(() =>
  typeof props.width === 'string' ? props.width : `${props.width}px`
)
</script>

<style lang="scss">
.w-aside {
  --w-aside-width: 200px;

  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 0 0 var(--w-aside-width);
  min-width: var(--w-aside-width);
  max-width: var(--w-aside-width);
  width: var(--w-aside-width);
  background: var(--w-aside-bg, var(--w-fill-light, #f9fafb));
  color: var(--w-text-color, #1f2937);
  transition: all 0.2s;
}
</style>
