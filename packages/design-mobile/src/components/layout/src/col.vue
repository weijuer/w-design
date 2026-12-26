<template>
  <div class="wm-col" :style="colStyle">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { MOBILE_ROW_KEY, wmColProps } from './interface'

defineOptions({ name: 'WmCol' })
const props = defineProps(wmColProps)
const rowCtx = inject(MOBILE_ROW_KEY, null)

const colStyle = computed(() => {
  const span = Math.max(0, Math.min(24, Number(props.span) || 0))
  const offset = Math.max(0, Math.min(24, Number(props.offset) || 0))
  const half = (rowCtx?.gutter.value ?? 0) / 2
  const widthPct = `${(span / 24) * 100}%`
  return {
    flex: `0 0 ${widthPct}`,
    maxWidth: widthPct,
    marginLeft: offset ? `${(offset / 24) * 100}%` : undefined,
    paddingLeft: half ? `${half}px` : undefined,
    paddingRight: half ? `${half}px` : undefined
  }
})
</script>
