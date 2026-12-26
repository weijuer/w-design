<template>
  <div class="wm-collapse-item" :class="{ 'is-expanded': expanded, 'is-disabled': disabled }">
    <button
      type="button"
      class="wm-collapse-item__title"
      :aria-expanded="expanded"
      :disabled="disabled"
      @click="onToggle"
    >
      <span class="wm-collapse-item__text">
        <slot name="title">{{ title }}</slot>
      </span>
      <span v-if="value" class="wm-collapse-item__value">{{ value }}</span>
      <wm-icon name="chevron-right" class="wm-collapse-item__arrow" />
    </button>
    <div v-show="expanded" class="wm-collapse-item__content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import WmIcon from '../../icon'
import { MOBILE_COLLAPSE_KEY, wmCollapseItemProps } from './interface'

defineOptions({ name: 'WmCollapseItem' })
const props = defineProps(wmCollapseItemProps)
const ctx = inject(MOBILE_COLLAPSE_KEY, null)

const expanded = computed(() => {
  if (!ctx) return false
  const val = ctx.activeNames.value
  return ctx.accordion.value ? val === props.name : Array.isArray(val) && val.includes(props.name)
})

const onToggle = () => {
  if (props.disabled) return
  ctx?.toggle(props.name)
}
</script>
