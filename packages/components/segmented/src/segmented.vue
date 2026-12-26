<template>
  <div
    ref="rootRef"
    class="w-segmented"
    :class="[
      `w-segmented--${size}`,
      { 'is-block': block, 'is-disabled': disabled, 'is-glass': glass }
    ]"
    role="radiogroup"
  >
    <span v-if="thumbReady" class="w-segmented__thumb" :style="thumbStyle" aria-hidden="true" />
    <button
      v-for="(opt, idx) in normalizedOptions"
      :key="opt.value"
      :ref="el => setItemRef(el as HTMLButtonElement | null, idx)"
      type="button"
      role="radio"
      class="w-segmented__item"
      :class="{
        'is-active': opt.value === modelValue,
        'is-disabled': disabled || opt.disabled
      }"
      :aria-checked="opt.value === modelValue"
      :disabled="disabled || opt.disabled"
      @click="onSelect(opt)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { type SegmentedOption, segmentedEmits, segmentedProps } from './interface'

defineOptions({
  name: 'WSegmented'
})

const props = defineProps(segmentedProps)
const emit = defineEmits(segmentedEmits)

const rootRef = ref<HTMLElement | null>(null)
const itemRefs = ref<Array<HTMLButtonElement | null>>([])
const thumbReady = ref(false)
const thumbLeft = ref(0)
const thumbWidth = ref(0)
const thumbHeight = ref(0)
let resizeObserver: ResizeObserver | null = null

const normalizedOptions = computed<SegmentedOption[]>(() =>
  props.options.map(item =>
    typeof item === 'object' ? item : { label: String(item), value: item }
  )
)

const setItemRef = (el: HTMLButtonElement | null, idx: number) => {
  itemRefs.value[idx] = el
}

const updateThumb = async () => {
  await nextTick()
  const activeIdx = normalizedOptions.value.findIndex(opt => opt.value === props.modelValue)
  const activeEl = activeIdx >= 0 ? itemRefs.value[activeIdx] : null
  if (!activeEl) {
    thumbReady.value = false
    return
  }
  thumbLeft.value = activeEl.offsetLeft
  thumbWidth.value = activeEl.offsetWidth
  thumbHeight.value = activeEl.offsetHeight
  thumbReady.value = activeEl.offsetWidth > 0
}

const thumbStyle = computed(() => ({
  width: `${thumbWidth.value}px`,
  height: `${thumbHeight.value}px`,
  transform: `translate3d(${thumbLeft.value}px, 0, 0)`
}))

const onSelect = (opt: SegmentedOption) => {
  if (props.disabled || opt.disabled || opt.value === props.modelValue) return
  emit('update:modelValue', opt.value)
  emit('change', opt.value)
}

onMounted(() => {
  updateThumb()
  if (typeof ResizeObserver !== 'undefined' && rootRef.value) {
    resizeObserver = new ResizeObserver(() => {
      updateThumb()
    })
    resizeObserver.observe(rootRef.value)
  }
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
})

watch(
  () => [props.modelValue, props.options, props.size, props.block],
  () => {
    updateThumb()
  },
  { deep: true }
)
</script>

<style lang="scss" src="./segmented.scss" />
