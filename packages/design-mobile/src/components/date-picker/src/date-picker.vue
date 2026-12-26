<template>
  <div class="wm-date-picker">
    <div class="wm-date-picker__header">
      <button type="button" class="wm-date-picker__btn" @click="emit('cancel')">取消</button>
      <span class="wm-date-picker__title">{{ title }}</span>
      <button type="button" class="wm-date-picker__btn is-confirm" @click="onConfirm">确认</button>
    </div>
    <div class="wm-date-picker__columns">
      <div v-for="(col, colIdx) in columnLists" :key="colIdx" class="wm-date-picker__column">
        <button
          v-for="opt in col"
          :key="opt.value"
          type="button"
          class="wm-date-picker__option"
          :class="{ 'is-active': innerVal[colIdx] === opt.value }"
          @click="selectVal(colIdx, opt.value)"
        >
          {{ opt.text }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { wmDatePickerEmits, wmDatePickerProps } from './interface'

defineOptions({ name: 'WmDatePicker' })
const props = defineProps(wmDatePickerProps)
const emit = defineEmits(wmDatePickerEmits)

const innerVal = ref<string[]>([...props.modelValue])

watch(
  () => props.modelValue,
  val => {
    innerVal.value = [...val]
  }
)

const pad = (n: number) => String(n).padStart(2, '0')

const columnLists = computed(() =>
  props.columnsType.map(type => {
    if (type === 'year') {
      const years = []
      for (let y = props.minYear; y <= props.maxYear; y++) {
        years.push({ text: `${y}年`, value: String(y) })
      }
      return years
    }
    if (type === 'month') {
      return Array.from({ length: 12 }, (_, i) => {
        const m = pad(i + 1)
        return { text: `${m}月`, value: m }
      })
    }
    const year = Number(innerVal.value[0]) || 2026
    const month = Number(innerVal.value[1]) || 1
    const daysInMonth = new Date(year, month, 0).getDate()
    return Array.from({ length: daysInMonth }, (_, i) => {
      const d = pad(i + 1)
      return { text: `${d}日`, value: d }
    })
  })
)

const selectVal = (colIdx: number, val: string) => {
  const next = [...innerVal.value]
  next[colIdx] = val
  innerVal.value = next
  emit('update:modelValue', next)
  emit('change', next)
}

const onConfirm = () => {
  emit('confirm', [...innerVal.value])
}
</script>

<style lang="scss" src="./date-picker.scss" />
