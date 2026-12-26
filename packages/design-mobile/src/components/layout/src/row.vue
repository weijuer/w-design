<template>
  <div class="wm-row" :class="{ 'is-nowrap': !wrap }" :style="rowStyle">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import { MOBILE_ROW_KEY, wmRowProps } from './interface'

defineOptions({ name: 'WmRow' })
const props = defineProps(wmRowProps)

const gutterNum = computed(() => Number(props.gutter) || 0)

const alignMap: Record<string, string> = {
  top: 'flex-start',
  center: 'center',
  bottom: 'flex-end'
}

const justifyMap: Record<string, string> = {
  start: 'flex-start',
  end: 'flex-end',
  center: 'center',
  'space-around': 'space-around',
  'space-between': 'space-between'
}

const rowStyle = computed(() => {
  const half = gutterNum.value / 2
  return {
    marginLeft: half ? `-${half}px` : undefined,
    marginRight: half ? `-${half}px` : undefined,
    justifyContent: justifyMap[props.justify] || 'flex-start',
    alignItems: alignMap[props.align] || 'flex-start'
  }
})

provide(MOBILE_ROW_KEY, {
  gutter: gutterNum
})
</script>

<style lang="scss" src="./layout.scss" />
