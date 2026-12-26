<template>
  <button
    type="button"
    role="tab"
    class="wm-sidebar-item"
    :class="{ 'is-active': isActive, 'is-disabled': disabled }"
    :aria-selected="isActive"
    :disabled="disabled"
    @click="onClick"
  >
    <wm-badge :dot="dot" :content="badge">
      <span class="wm-sidebar-item__text">{{ title }}</span>
    </wm-badge>
  </button>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, inject } from 'vue'
import WmBadge from '../../badge'
import { SIDEBAR_KEY, wmSidebarItemProps } from './interface'

defineOptions({ name: 'WmSidebarItem' })
const props = defineProps(wmSidebarItemProps)
const ctx = inject(SIDEBAR_KEY, null)
const uid = getCurrentInstance()?.uid ?? 0

const itemKey = computed(() => (props.name !== undefined ? props.name : uid))
const isActive = computed(() => ctx?.active.value === itemKey.value)

const onClick = () => {
  if (props.disabled) return
  ctx?.select(itemKey.value)
}
</script>
