<template>
  <slot v-if="false"></slot>
</template>

<script setup lang="ts">
import { getCurrentInstance, inject, onBeforeUnmount, onMounted, useSlots, watch } from 'vue'
import { type ColumnType, TABLE_COLUMNS_KEY, tableColumnProps } from './interface'

defineOptions({ name: 'WTableColumn' })
const props = defineProps(tableColumnProps)
const slots = useSlots()
const ctx = inject(TABLE_COLUMNS_KEY, null)
const uid = getCurrentInstance()?.uid ?? 0

const buildMeta = (): ColumnType & { __uid: number } => {
  const key = props.prop || props.name || props.columnKey || `col-${uid}`
  return {
    __uid: uid,
    key,
    name: props.prop || props.name || key,
    label: props.label,
    width: props.width,
    align: props.align,
    sorter: props.sorter,
    fixed: props.fixed,
    ellipsis: props.ellipsis,
    scopedSlot: undefined,
    renderSlot: slots.default,
    headerSlot: slots.header
  }
}

onMounted(() => ctx?.register(buildMeta()))
watch(
  () => [
    props.prop,
    props.name,
    props.label,
    props.width,
    props.align,
    props.sorter,
    props.ellipsis
  ],
  () => {
    ctx?.register(buildMeta())
  }
)
onBeforeUnmount(() => ctx?.unregister(uid))
</script>
