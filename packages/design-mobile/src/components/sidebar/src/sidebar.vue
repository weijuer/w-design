<template>
  <aside class="wm-sidebar" role="tablist">
    <slot></slot>
  </aside>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import { SIDEBAR_KEY, wmSidebarEmits, wmSidebarProps } from './interface'

defineOptions({ name: 'WmSidebar' })
const props = defineProps(wmSidebarProps)
const emit = defineEmits(wmSidebarEmits)

const select = (name: number | string) => {
  emit('update:modelValue', name)
  emit('change', name)
}

provide(SIDEBAR_KEY, {
  active: computed(() => props.modelValue),
  select
})
</script>

<style lang="scss" src="./sidebar.scss" />
