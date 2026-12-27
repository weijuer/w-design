<template>
  <div
    ref="containerRef"
    class="w-virtual-list"
    :style="{ height: resolvedHeight }"
    @scroll="onScroll"
  >
    <div
      class="w-virtual-list__inner"
      :style="{ paddingTop: `${offsetTop}px`, paddingBottom: `${paddingBottom}px` }"
    >
      <div
        v-for="{ data, index } in visibleItems"
        :key="data?.[itemKey] ?? index"
        class="w-virtual-list__item"
        :style="{ height: `${itemHeight}px` }"
      >
        <slot :item="data" :index="index" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useVirtualList } from '@w-design/hooks'
import { virtualListProps } from './interface'

defineOptions({ name: 'WVirtualList' })
const props = defineProps(virtualListProps)

const numericHeight = computed(() => {
  if (typeof props.height === 'number') return props.height
  const parsed = Number.parseFloat(String(props.height))
  return Number.isFinite(parsed) ? parsed : 360
})

const resolvedHeight = computed(() =>
  typeof props.height === 'number' ? `${props.height}px` : String(props.height)
)

const {
  containerRef,
  visibleItems: rawVisibleItems,
  offsetTop: rawOffsetTop,
  paddingBottom: rawPaddingBottom,
  onScroll,
  scrollToIndex
} = useVirtualList(() => props.items, {
  itemHeight: () => props.itemHeight,
  containerHeight: () => numericHeight.value,
  overscan: props.overscan
})

const visibleItems = computed(() => rawVisibleItems.value)
const offsetTop = computed(() => rawOffsetTop.value)
const paddingBottom = computed(() => rawPaddingBottom.value)

defineExpose({
  scrollToIndex
})
</script>

<style lang="scss" src="./virtual-list.scss" />
