<template>
  <div class="w-calendar" role="application" aria-label="日历">
    <header class="w-calendar__header">
      <div class="w-calendar__nav-group">
        <button
          type="button"
          class="w-calendar__nav-btn"
          aria-label="上一年"
          @click="shiftYear(-1)"
        >
          «
        </button>
        <button
          type="button"
          class="w-calendar__nav-btn"
          aria-label="上一月"
          @click="shiftMonth(-1)"
        >
          ‹
        </button>
      </div>
      <span class="w-calendar__title">{{ viewYear }} 年 {{ viewMonth + 1 }} 月</span>
      <div class="w-calendar__nav-group">
        <button
          type="button"
          class="w-calendar__nav-btn"
          aria-label="下一月"
          @click="shiftMonth(1)"
        >
          ›
        </button>
        <button type="button" class="w-calendar__nav-btn" aria-label="下一年" @click="shiftYear(1)">
          »
        </button>
      </div>
    </header>

    <div class="w-calendar__weekdays">
      <span v-for="w in weekdays" :key="w">{{ w }}</span>
    </div>

    <div class="w-calendar__grid">
      <button
        v-for="cell in cells"
        :key="cell.dateStr"
        type="button"
        class="w-calendar__cell"
        :class="{
          'is-other-month': !cell.inMonth,
          'is-today': cell.isToday,
          'is-selected': cell.dateStr === modelValue,
          'is-disabled': cell.disabled
        }"
        :disabled="cell.disabled || readonly"
        @click="selectDate(cell.dateStr)"
      >
        <slot name="cell" :date="cell.dateStr" :day="cell.day" :in-month="cell.inMonth">
          {{ cell.day }}
        </slot>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { calendarEmits, calendarProps } from './interface'

defineOptions({
  name: 'WCalendar'
})

const props = defineProps(calendarProps)
const emit = defineEmits(calendarEmits)

const pad2 = (n: number) => String(n).padStart(2, '0')
const formatDate = (y: number, m: number, d: number) => `${y}-${pad2(m + 1)}-${pad2(d)}`
const parseDate = (str: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str)
  return m ? { year: Number(m[1]), month: Number(m[2]) - 1, day: Number(m[3]) } : null
}

const now = new Date()
const todayStr = formatDate(now.getFullYear(), now.getMonth(), now.getDate())
const initial = parseDate(props.modelValue)
const viewYear = ref(initial?.year ?? now.getFullYear())
const viewMonth = ref(initial?.month ?? now.getMonth())

watch(
  () => props.modelValue,
  val => {
    const p = parseDate(val)
    if (p) {
      viewYear.value = p.year
      viewMonth.value = p.month
    }
  }
)

const weekdays = ['日', '一', '二', '三', '四', '五', '六']

const isDateDisabled = (dateStr: string) => {
  if (props.min && dateStr < props.min) return true
  if (props.max && dateStr > props.max) return true
  return false
}

const cells = computed(() => {
  const year = viewYear.value
  const month = viewMonth.value
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevDays = new Date(year, month, 0).getDate()
  const list: Array<{
    day: number
    dateStr: string
    inMonth: boolean
    isToday: boolean
    disabled: boolean
  }> = []

  for (let i = firstDay - 1; i >= 0; i--) {
    const d = prevDays - i
    const pm = month === 0 ? 11 : month - 1
    const py = month === 0 ? year - 1 : year
    const dateStr = formatDate(py, pm, d)
    list.push({
      day: d,
      dateStr,
      inMonth: false,
      isToday: dateStr === todayStr,
      disabled: isDateDisabled(dateStr)
    })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = formatDate(year, month, d)
    list.push({
      day: d,
      dateStr,
      inMonth: true,
      isToday: dateStr === todayStr,
      disabled: isDateDisabled(dateStr)
    })
  }
  const rest = 42 - list.length
  for (let d = 1; d <= rest; d++) {
    const nm = month === 11 ? 0 : month + 1
    const ny = month === 11 ? year + 1 : year
    const dateStr = formatDate(ny, nm, d)
    list.push({
      day: d,
      dateStr,
      inMonth: false,
      isToday: dateStr === todayStr,
      disabled: isDateDisabled(dateStr)
    })
  }
  return list
})

const shiftMonth = (delta: number) => {
  let m = viewMonth.value + delta
  let y = viewYear.value
  if (m < 0) {
    m = 11
    y -= 1
  } else if (m > 11) {
    m = 0
    y += 1
  }
  viewYear.value = y
  viewMonth.value = m
}

const shiftYear = (delta: number) => {
  viewYear.value += delta
}

const selectDate = (dateStr: string) => {
  if (props.readonly || isDateDisabled(dateStr)) return
  emit('update:modelValue', dateStr)
  emit('change', dateStr)
}
</script>

<style lang="scss" src="./calendar.scss" />
