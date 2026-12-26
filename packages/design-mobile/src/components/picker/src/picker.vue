<template>
  <div class="wm-picker">
    <div v-if="showToolbar" class="wm-picker__toolbar">
      <button type="button" class="wm-picker__cancel" @click="emit('cancel')">
        {{ cancelButtonText }}
      </button>
      <div class="wm-picker__title">{{ title }}</div>
      <button type="button" class="wm-picker__confirm" @click="onConfirm">
        {{ confirmButtonText }}
      </button>
    </div>
    <div class="wm-picker__columns">
      <ul
        v-for="(col, colIdx) in normalizedColumns"
        :key="colIdx"
        class="wm-picker__column"
        role="listbox"
      >
        <li
          v-for="opt in col"
          :key="opt.value"
          class="wm-picker__option"
          :class="{
            'is-selected': selectedValues[colIdx] === opt.value,
            'is-disabled': opt.disabled
          }"
          role="option"
          :aria-selected="selectedValues[colIdx] === opt.value"
          @click="onSelect(colIdx, opt)"
        >
          {{ opt.text }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { type MobilePickerOption, wmPickerEmits, wmPickerProps } from './interface'

defineOptions({ name: 'WmPicker' })
const props = defineProps(wmPickerProps)
const emit = defineEmits(wmPickerEmits)

const normalizedColumns = computed<MobilePickerOption[][]>(() => {
  if (!props.columns.length) return []
  return Array.isArray(props.columns[0])
    ? (props.columns as MobilePickerOption[][])
    : [props.columns as MobilePickerOption[]]
})

const selectedValues = ref<Array<string | number>>([])

watch(
  [() => props.modelValue, normalizedColumns],
  ([mv, cols]) => {
    selectedValues.value = cols.map((col, idx) =>
      mv[idx] !== undefined ? mv[idx] : (col[0]?.value ?? '')
    )
  },
  { immediate: true }
)

const onSelect = (colIdx: number, opt: MobilePickerOption) => {
  if (opt.disabled) return
  const next = [...selectedValues.value]
  next[colIdx] = opt.value
  selectedValues.value = next
  emit('update:modelValue', next)
  emit('change', next)
}

const onConfirm = () => {
  emit('confirm', [...selectedValues.value])
}
</script>

<style lang="scss" src="./picker.scss" />
