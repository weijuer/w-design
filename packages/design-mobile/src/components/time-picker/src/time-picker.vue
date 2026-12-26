<template>
  <div class="wm-time-picker">
    <div class="wm-time-picker__header">
      <button type="button" class="wm-time-picker__btn" @click="emit('cancel')">取消</button>
      <span class="wm-time-picker__title">{{ title }}</span>
      <button type="button" class="wm-time-picker__btn is-confirm" @click="onConfirm">确认</button>
    </div>
    <div class="wm-time-picker__columns">
      <div v-for="(col, colIdx) in columnLists" :key="colIdx" class="wm-time-picker__column">
        <button
          v-for="opt in col"
          :key="opt.value"
          type="button"
          class="wm-time-picker__option"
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
import { wmTimePickerEmits, wmTimePickerProps } from './interface'

defineOptions({ name: 'WmTimePicker' })
const props = defineProps(wmTimePickerProps)
const emit = defineEmits(wmTimePickerEmits)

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
    const count = type === 'hour' ? 24 : 60
    const unit = type === 'hour' ? '时' : type === 'minute' ? '分' : '秒'
    return Array.from({ length: count }, (_, i) => {
      const val = pad(i)
      return { text: `${val}${unit}`, value: val }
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

<style lang="scss" src="./time-picker.scss" />
