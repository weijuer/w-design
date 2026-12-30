<template>
  <div
    class="wm-segmented"
    :class="[
      `wm-segmented--${size}`,
      { 'is-block': block, 'is-disabled': disabled, 'is-glass': glass }
    ]"
    role="tablist"
  >
    <div
      v-if="activeIndex >= 0 && normalizedOptions.length > 0"
      class="wm-segmented__thumb"
      :style="thumbStyle"
      aria-hidden="true"
    />
    <button
      v-for="item in normalizedOptions"
      :key="String(item.value)"
      type="button"
      role="tab"
      class="wm-segmented__item"
      :class="{
        'is-active': item.value === modelValue,
        'is-disabled': disabled || item.disabled
      }"
      :aria-selected="item.value === modelValue"
      :disabled="disabled || item.disabled"
      @click="onSelect(item)"
    >
      {{ item.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { type WmSegmentedOption, wmSegmentedEmits, wmSegmentedProps } from './interface'

defineOptions({ name: 'WmSegmented' })

const props = defineProps(wmSegmentedProps)
const emit = defineEmits(wmSegmentedEmits)

const normalizedOptions = computed<WmSegmentedOption[]>(() =>
  props.options.map(opt => (typeof opt === 'object' ? opt : { label: String(opt), value: opt }))
)

const activeIndex = computed(() =>
  normalizedOptions.value.findIndex(item => item.value === props.modelValue)
)

const thumbStyle = computed(() => {
  const count = normalizedOptions.value.length || 1
  const idx = Math.max(0, activeIndex.value)
  return {
    width: `calc((100% - 8px) / ${count})`,
    transform: `translateX(${idx * 100}%)`
  }
})

const onSelect = (item: WmSegmentedOption) => {
  if (props.disabled || item.disabled || item.value === props.modelValue) return
  emit('update:modelValue', item.value)
  emit('change', item.value)
}
</script>

<style lang="scss" src="./segmented.scss" />
