import { type MaybeRefOrGetter, computed, ref, toValue } from 'vue'

export interface UseVirtualListOptions {
  itemHeight: MaybeRefOrGetter<number>
  containerHeight: MaybeRefOrGetter<number>
  overscan?: number
}

export interface VirtualListItem<T> {
  data: T
  index: number
}

/**
 * Lightweight, SSR-safe virtual scroll composable for large lists, tables, and trees.
 */
export function useVirtualList<T>(items: MaybeRefOrGetter<T[]>, options: UseVirtualListOptions) {
  const containerRef = ref<HTMLElement | null>(null)
  const scrollTop = ref(0)
  const overscan = Math.max(0, options.overscan ?? 6)

  const itemList = computed(() => toValue(items) ?? [])
  const itemSize = computed(() => Math.max(1, Number(toValue(options.itemHeight)) || 40))
  const viewportHeight = computed(() =>
    Math.max(1, Number(toValue(options.containerHeight)) || 400)
  )

  const totalHeight = computed(() => itemList.value.length * itemSize.value)

  const startIndex = computed(() => {
    const raw = Math.floor(scrollTop.value / itemSize.value) - overscan
    return Math.max(0, raw)
  })

  const visibleCount = computed(() => Math.ceil(viewportHeight.value / itemSize.value))

  const endIndex = computed(() => {
    const raw = startIndex.value + visibleCount.value + overscan * 2
    return Math.min(itemList.value.length, raw)
  })

  const visibleItems = computed<VirtualListItem<T>[]>(() => {
    const slice = itemList.value.slice(startIndex.value, endIndex.value)
    return slice.map((data, idx) => ({
      data,
      index: startIndex.value + idx
    }))
  })

  const offsetTop = computed(() => startIndex.value * itemSize.value)
  const paddingBottom = computed(() =>
    Math.max(0, totalHeight.value - endIndex.value * itemSize.value)
  )

  const onScroll = (event: Event) => {
    const target = event.target as HTMLElement | null
    if (!target) return
    scrollTop.value = target.scrollTop
  }

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(itemList.value.length - 1, index))
    const targetTop = clamped * itemSize.value
    scrollTop.value = targetTop
    if (containerRef.value) {
      containerRef.value.scrollTop = targetTop
    }
  }

  return {
    containerRef,
    scrollTop,
    totalHeight,
    startIndex,
    endIndex,
    offsetTop,
    paddingBottom,
    visibleItems,
    onScroll,
    scrollToIndex
  }
}
