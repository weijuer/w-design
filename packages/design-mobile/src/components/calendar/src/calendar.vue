<template>
  <div class="wm-calendar">
    <div class="wm-calendar__header">
      <div class="wm-calendar__title">{{ title }}</div>
      <div class="wm-calendar__month">{{ year }}年{{ month + 1 }}月</div>
      <div class="wm-calendar__weekdays">
        <span v-for="w in ['日', '一', '二', '三', '四', '五', '六']" :key="w">{{ w }}</span>
      </div>
    </div>
    <div class="wm-calendar__days">
      <span v-for="b in firstDayOffset" :key="`b-${b}`" class="wm-calendar__day is-blank" />
      <button
        v-for="d in daysInMonth"
        :key="d"
        type="button"
        class="wm-calendar__day"
        :class="{ 'is-selected': isSelected(d), 'is-in-range': isInRange(d) }"
        @click="onPickDay(d)"
      >
        {{ d }}
      </button>
    </div>
    <div v-if="showConfirm" class="wm-calendar__footer">
      <wm-button type="primary" round block :disabled="!canConfirm" @click="onConfirm">
        {{ confirmText }}
      </wm-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import WmButton from '../../button'
import { wmCalendarEmits, wmCalendarProps } from './interface'

defineOptions({ name: 'WmCalendar' })
const props = defineProps(wmCalendarProps)
const emit = defineEmits(wmCalendarEmits)

const now = new Date()
const year = ref(now.getFullYear())
const month = ref(now.getMonth())
const selectedSingle = ref<Date | null>(new Date(year.value, month.value, now.getDate()))
const selectedRange = ref<Date[]>([])

const firstDayOffset = computed(() => new Date(year.value, month.value, 1).getDay())
const daysInMonth = computed(() => new Date(year.value, month.value + 1, 0).getDate())

const toDate = (d: number) => new Date(year.value, month.value, d)

const isSelected = (d: number) => {
  const cur = toDate(d).getTime()
  if (props.type === 'single') {
    return selectedSingle.value?.getTime() === cur
  }
  return selectedRange.value.some(item => item.getTime() === cur)
}

const isInRange = (d: number) => {
  if (props.type !== 'range' || selectedRange.value.length !== 2) return false
  const cur = toDate(d).getTime()
  return cur > selectedRange.value[0].getTime() && cur < selectedRange.value[1].getTime()
}

const canConfirm = computed(() =>
  props.type === 'single' ? Boolean(selectedSingle.value) : selectedRange.value.length === 2
)

const onPickDay = (d: number) => {
  const picked = toDate(d)
  if (props.type === 'single') {
    selectedSingle.value = picked
    emit('select', picked)
    return
  }
  if (selectedRange.value.length !== 1) {
    selectedRange.value = [picked]
  } else {
    const [start] = selectedRange.value
    const pair: [Date, Date] =
      picked.getTime() >= start.getTime() ? [start, picked] : [picked, start]
    selectedRange.value = pair
    emit('select', pair)
  }
}

const onConfirm = () => {
  if (props.type === 'single' && selectedSingle.value) {
    emit('confirm', selectedSingle.value)
  } else if (props.type === 'range' && selectedRange.value.length === 2) {
    emit('confirm', [selectedRange.value[0], selectedRange.value[1]])
  }
}
</script>

<style lang="scss" src="./calendar.scss" />
