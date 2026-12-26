<template>
  <button
    type="button"
    role="tab"
    class="wm-tabbar-item"
    :class="{ 'is-active': isActive }"
    :style="itemStyle"
    :aria-selected="isActive"
    @click="onClick"
  >
    <wm-badge :dot="dot" :content="badge">
      <slot name="icon" :active="isActive">
        <wm-icon v-if="icon" :name="icon" class="wm-tabbar-item__icon" />
      </slot>
    </wm-badge>
    <span class="wm-tabbar-item__text">
      <slot></slot>
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, inject } from 'vue'
import WmBadge from '../../badge'
import WmIcon from '../../icon'
import { TABBAR_KEY, wmTabbarItemProps } from './interface'

defineOptions({ name: 'WmTabbarItem' })
const props = defineProps(wmTabbarItemProps)
const ctx = inject(TABBAR_KEY, null)
const uid = getCurrentInstance()?.uid ?? 0

const itemKey = computed(() => (props.name !== undefined ? props.name : uid))
const isActive = computed(() => ctx?.active.value === itemKey.value)

const itemStyle = computed(() => {
  if (!ctx) return undefined
  if (isActive.value && ctx.activeColor.value) return { color: ctx.activeColor.value }
  if (!isActive.value && ctx.inactiveColor.value) return { color: ctx.inactiveColor.value }
  return undefined
})

const onClick = () => {
  ctx?.selectItem(itemKey.value)
}
</script>
