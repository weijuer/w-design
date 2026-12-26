<template>
  <div class="wm-collapse" :class="{ 'has-border': border }">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { provide, toRef } from 'vue'
import {
  MOBILE_COLLAPSE_KEY,
  type MobileCollapseName,
  wmCollapseEmits,
  wmCollapseProps
} from './interface'

defineOptions({ name: 'WmCollapse' })
const props = defineProps(wmCollapseProps)
const emit = defineEmits(wmCollapseEmits)

const toggle = (name: MobileCollapseName) => {
  let next: MobileCollapseName | MobileCollapseName[]
  if (props.accordion) {
    next = props.modelValue === name ? '' : name
  } else {
    const list = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const idx = list.indexOf(name)
    if (idx === -1) list.push(name)
    else list.splice(idx, 1)
    next = list
  }
  emit('update:modelValue', next)
  emit('change', next)
}

provide(MOBILE_COLLAPSE_KEY, {
  activeNames: toRef(props, 'modelValue'),
  accordion: toRef(props, 'accordion'),
  toggle
})
</script>

<style lang="scss" src="./collapse.scss" />
