<template>
  <div
    class="w-date-picker"
    :class="{ 'is-disabled': disabled, 'is-invalid': invalid, 'is-glass': glass }"
  >
    <label v-if="label" class="w-date-picker__label" :for="inputId">{{ label }}</label>
    <div
      ref="triggerRef"
      class="w-date-picker__control"
      :class="{ 'is-open': isOpen }"
      @click="toggleOpen"
    >
      <input
        :id="inputId"
        class="w-date-picker__input"
        type="text"
        readonly
        :value="displayValue"
        :placeholder="resolvedPlaceholder"
        :disabled="disabled"
        :aria-expanded="isOpen"
        :aria-invalid="invalid"
      />
      <button
        v-if="clearable && hasValue && !disabled && !readonly"
        type="button"
        class="w-date-picker__clear"
        aria-label="Clear date"
        @click.stop="onClear"
      >
        <w-icon name="close-outlined" size="small" />
      </button>
      <span class="w-date-picker__icon" aria-hidden="true">
        <svg
          viewBox="0 0 16 16"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
        >
          <rect x="2" y="3" width="12" height="11" rx="2" />
          <path d="M5 1.5v3M11 1.5v3M2 6.5h12" />
        </svg>
      </span>
    </div>
    <div v-if="invalid && errorMessage" class="w-date-picker__error" role="alert">
      {{ errorMessage }}
    </div>

    <Teleport :to="teleportTarget">
      <Transition name="w-date-picker-fade">
        <div
          v-if="isOpen"
          ref="panelRef"
          class="w-date-picker__panel"
          :class="{ 'is-range': isRange, 'is-glass': glass }"
          :style="panelStyle"
          role="dialog"
          aria-label="选择日期"
        >
          <div class="w-date-picker__header">
            <div class="w-date-picker__nav-group">
              <button
                type="button"
                class="w-date-picker__nav-btn"
                :aria-label="pickerView === 'year' ? '上十二年' : '上一年'"
                @click="pickerView === 'year' ? shiftYearRange(-12) : shiftYear(-1)"
              >
                «
              </button>
              <button
                v-if="pickerView === 'date'"
                type="button"
                class="w-date-picker__nav-btn"
                aria-label="上一月"
                @click="shiftMonth(-1)"
              >
                ‹
              </button>
            </div>
            <div class="w-date-picker__current-wrap">
              <template v-if="pickerView === 'date'">
                <button
                  type="button"
                  class="w-date-picker__current-btn"
                  aria-label="选择年份"
                  @click="openYearView"
                >
                  {{ viewYear }} 年
                </button>
                <button
                  type="button"
                  class="w-date-picker__current-btn"
                  aria-label="选择月份"
                  @click="openMonthView"
                >
                  {{ viewMonth + 1 }} 月
                </button>
              </template>
              <button
                v-else-if="pickerView === 'month'"
                type="button"
                class="w-date-picker__current-btn"
                aria-label="选择年份"
                @click="openYearView"
              >
                {{ viewYear }} 年
              </button>
              <span v-else class="w-date-picker__current">
                {{ yearRangeStart }} - {{ yearRangeStart + 11 }}
              </span>
            </div>
            <div class="w-date-picker__nav-group">
              <button
                v-if="pickerView === 'date'"
                type="button"
                class="w-date-picker__nav-btn"
                aria-label="下一月"
                @click="shiftMonth(1)"
              >
                ›
              </button>
              <button
                type="button"
                class="w-date-picker__nav-btn"
                :aria-label="pickerView === 'year' ? '下十二年' : '下一年'"
                @click="pickerView === 'year' ? shiftYearRange(12) : shiftYear(1)"
              >
                »
              </button>
            </div>
          </div>

          <div
            v-if="pickerView === 'year'"
            class="w-date-picker__grid"
            role="grid"
            aria-label="年份选择"
          >
            <button
              v-for="yr in yearCells"
              :key="yr"
              type="button"
              class="w-date-picker__grid-cell"
              :class="{
                'is-current': yr === now.getFullYear(),
                'is-selected': yr === viewYear
              }"
              @click="selectYear(yr)"
            >
              {{ yr }}
            </button>
          </div>

          <div
            v-else-if="pickerView === 'month'"
            class="w-date-picker__grid"
            role="grid"
            aria-label="月份选择"
          >
            <button
              v-for="(labelText, idx) in monthLabels"
              :key="labelText"
              type="button"
              class="w-date-picker__grid-cell"
              :class="{
                'is-current': idx === now.getMonth() && viewYear === now.getFullYear(),
                'is-selected': idx === viewMonth
              }"
              @click="selectMonth(idx)"
            >
              {{ labelText }}
            </button>
          </div>

          <template v-else>
            <div class="w-date-picker__weekdays">
              <span v-for="d in weekdays" :key="d">{{ d }}</span>
            </div>
            <div class="w-date-picker__days">
              <button
                v-for="cell in calendarCells"
                :key="cell.dateStr"
                type="button"
                class="w-date-picker__day"
                :class="{
                  'is-other-month': !cell.inMonth,
                  'is-today': cell.isToday,
                  'is-selected': isCellSelected(cell.dateStr),
                  'is-in-range': isCellInRange(cell.dateStr),
                  'is-disabled': cell.disabled
                }"
                :disabled="cell.disabled"
                @mouseenter="hoverDate = cell.dateStr"
                @mouseleave="hoverDate = ''"
                @click="selectDate(cell.dateStr)"
              >
                {{ cell.day }}
              </button>
            </div>
          </template>

          <div v-if="hasTime" class="w-date-picker__time-bar">
            <span class="w-date-picker__time-label">时间</span>
            <div class="w-date-picker__time-inputs">
              <select v-model="draftHour" class="w-date-picker__time-select" aria-label="小时">
                <option v-for="h in hours" :key="h" :value="h">{{ h }}</option>
              </select>
              <span>:</span>
              <select v-model="draftMinute" class="w-date-picker__time-select" aria-label="分钟">
                <option v-for="m in minutes" :key="m" :value="m">{{ m }}</option>
              </select>
            </div>
          </div>

          <div class="w-date-picker__footer">
            <button type="button" class="w-date-picker__today-btn" @click="selectToday">
              {{ isRange ? '今日区间' : '今天' }}
            </button>
            <button
              v-if="hasTime || isRange"
              type="button"
              class="w-date-picker__ok-btn"
              @click="confirmSelection"
            >
              确定
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import WIcon from '../../icon'
import { useId } from '../../_utils'
import { useFloatingPopup } from '../../_utils/popup'
import { datePickerEmits, datePickerProps } from './interface'

defineOptions({
  name: 'WDatePicker'
})

const props = defineProps(datePickerProps)
const emit = defineEmits(datePickerEmits)
const inputId = `w-date-${useId()}`

const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)

const isRange = computed(
  () => props.range || props.type === 'daterange' || props.type === 'datetimerange'
)
const hasTime = computed(
  () => props.showTime || props.type === 'datetime' || props.type === 'datetimerange'
)

const { teleportTarget, panelStyle } = useFloatingPopup(triggerRef, panelRef, isOpen, {
  minWidth: 288
})

const pad2 = (n: number) => String(n).padStart(2, '0')
const formatDate = (y: number, m: number, d: number) => `${y}-${pad2(m + 1)}-${pad2(d)}`

const extractDatePart = (val: string) => (val ? val.slice(0, 10) : '')
const extractTimePart = (val: string) => {
  const m = /\s(\d{2}):(\d{2})/.exec(val)
  return m ? { hour: m[1], minute: m[2] } : { hour: '00', minute: '00' }
}

const parseDate = (str: string) => {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(str)
  if (!match) return null
  return { year: Number(match[1]), month: Number(match[2]) - 1, day: Number(match[3]) }
}

const now = new Date()
const todayStr = formatDate(now.getFullYear(), now.getMonth(), now.getDate())

const draftStart = ref('')
const draftEnd = ref('')
const hoverDate = ref('')
const draftHour = ref('00')
const draftMinute = ref('00')

const syncDraftFromModel = () => {
  if (Array.isArray(props.modelValue)) {
    draftStart.value = extractDatePart(props.modelValue[0] ?? '')
    draftEnd.value = extractDatePart(props.modelValue[1] ?? '')
    const t = extractTimePart(props.modelValue[0] ?? '')
    draftHour.value = t.hour
    draftMinute.value = t.minute
  } else {
    draftStart.value = extractDatePart(props.modelValue ?? '')
    draftEnd.value = ''
    const t = extractTimePart(props.modelValue ?? '')
    draftHour.value = t.hour
    draftMinute.value = t.minute
  }
}

syncDraftFromModel()

const initialParsed = parseDate(draftStart.value)
const viewYear = ref(initialParsed?.year ?? now.getFullYear())
const viewMonth = ref(initialParsed?.month ?? now.getMonth())
const pickerView = ref<'date' | 'month' | 'year'>('date')
const yearRangeStart = ref(Math.floor(viewYear.value / 12) * 12)

const monthLabels = [
  '1月',
  '2月',
  '3月',
  '4月',
  '5月',
  '6月',
  '7月',
  '8月',
  '9月',
  '10月',
  '11月',
  '12月'
]

const yearCells = computed(() => Array.from({ length: 12 }, (_, i) => yearRangeStart.value + i))

watch(
  () => props.modelValue,
  () => {
    syncDraftFromModel()
    const parsed = parseDate(draftStart.value)
    if (parsed) {
      viewYear.value = parsed.year
      viewMonth.value = parsed.month
    }
  },
  { deep: true }
)

const hours = Array.from({ length: 24 }, (_, i) => pad2(i))
const minutes = Array.from({ length: 60 }, (_, i) => pad2(i))
const weekdays = ['日', '一', '二', '三', '四', '五', '六']

const hasValue = computed(() =>
  Array.isArray(props.modelValue) ? props.modelValue.some(Boolean) : Boolean(props.modelValue)
)

const displayValue = computed(() => {
  if (Array.isArray(props.modelValue)) {
    const [s, e] = props.modelValue
    if (!s && !e) return ''
    return `${s || ''}${props.rangeSeparator}${e || ''}`
  }
  return props.modelValue || ''
})

const resolvedPlaceholder = computed(() => {
  if (props.placeholder) return props.placeholder
  if (isRange.value)
    return `${props.startPlaceholder}${props.rangeSeparator}${props.endPlaceholder}`
  return hasTime.value ? '请选择日期时间' : '请选择日期'
})

const isDateDisabled = (dateStr: string) => {
  const minD = extractDatePart(props.min)
  const maxD = extractDatePart(props.max)
  if (minD && dateStr < minD) return true
  if (maxD && dateStr > maxD) return true
  return false
}

const calendarCells = computed(() => {
  const year = viewYear.value
  const month = viewMonth.value
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevMonthDays = new Date(year, month, 0).getDate()
  const cells: Array<{
    day: number
    dateStr: string
    inMonth: boolean
    isToday: boolean
    disabled: boolean
  }> = []

  for (let i = firstDay - 1; i >= 0; i--) {
    const d = prevMonthDays - i
    const pm = month === 0 ? 11 : month - 1
    const py = month === 0 ? year - 1 : year
    const dateStr = formatDate(py, pm, d)
    cells.push({
      day: d,
      dateStr,
      inMonth: false,
      isToday: dateStr === todayStr,
      disabled: isDateDisabled(dateStr)
    })
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = formatDate(year, month, d)
    cells.push({
      day: d,
      dateStr,
      inMonth: true,
      isToday: dateStr === todayStr,
      disabled: isDateDisabled(dateStr)
    })
  }

  const remaining = 42 - cells.length
  for (let d = 1; d <= remaining; d++) {
    const nm = month === 11 ? 0 : month + 1
    const ny = month === 11 ? year + 1 : year
    const dateStr = formatDate(ny, nm, d)
    cells.push({
      day: d,
      dateStr,
      inMonth: false,
      isToday: dateStr === todayStr,
      disabled: isDateDisabled(dateStr)
    })
  }

  return cells
})

const isCellSelected = (dateStr: string) => {
  if (isRange.value) {
    return dateStr === draftStart.value || dateStr === draftEnd.value
  }
  return dateStr === draftStart.value
}

const isCellInRange = (dateStr: string) => {
  if (!isRange.value || !draftStart.value) return false
  const end = draftEnd.value || hoverDate.value
  if (!end) return false
  const [low, high] = draftStart.value <= end ? [draftStart.value, end] : [end, draftStart.value]
  return dateStr > low && dateStr < high
}

const formatWithTime = (dateStr: string) =>
  hasTime.value ? `${dateStr} ${draftHour.value}:${draftMinute.value}` : dateStr

const commitValue = () => {
  if (isRange.value) {
    if (!draftStart.value || !draftEnd.value) return
    const [low, high] =
      draftStart.value <= draftEnd.value
        ? [draftStart.value, draftEnd.value]
        : [draftEnd.value, draftStart.value]
    const next = [formatWithTime(low), formatWithTime(high)]
    emit('update:modelValue', next)
    emit('change', next)
  } else if (draftStart.value) {
    const next = formatWithTime(draftStart.value)
    emit('update:modelValue', next)
    emit('change', next)
  }
}

const toggleOpen = () => {
  if (props.disabled || props.readonly) return
  if (!isOpen.value) {
    syncDraftFromModel()
    pickerView.value = 'date'
    yearRangeStart.value = Math.floor(viewYear.value / 12) * 12
  }
  isOpen.value = !isOpen.value
}

const openYearView = () => {
  yearRangeStart.value = Math.floor(viewYear.value / 12) * 12
  pickerView.value = pickerView.value === 'year' ? 'date' : 'year'
}

const openMonthView = () => {
  pickerView.value = pickerView.value === 'month' ? 'date' : 'month'
}

const shiftYearRange = (delta: number) => {
  yearRangeStart.value += delta
}

const selectYear = (yr: number) => {
  viewYear.value = yr
  pickerView.value = 'month'
}

const selectMonth = (m: number) => {
  viewMonth.value = m
  pickerView.value = 'date'
}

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
  if (isDateDisabled(dateStr)) return
  if (isRange.value) {
    if (!draftStart.value || (draftStart.value && draftEnd.value)) {
      draftStart.value = dateStr
      draftEnd.value = ''
    } else {
      draftEnd.value = dateStr
      commitValue()
      if (!hasTime.value) isOpen.value = false
    }
  } else {
    draftStart.value = dateStr
    commitValue()
    if (!hasTime.value) isOpen.value = false
  }
}

const selectToday = () => {
  if (isDateDisabled(todayStr)) {
    viewYear.value = now.getFullYear()
    viewMonth.value = now.getMonth()
    return
  }
  if (hasTime.value) {
    draftHour.value = pad2(now.getHours())
    draftMinute.value = pad2(now.getMinutes())
  }
  if (isRange.value) {
    draftStart.value = todayStr
    draftEnd.value = todayStr
  } else {
    draftStart.value = todayStr
  }
  commitValue()
  if (!hasTime.value) isOpen.value = false
}

const confirmSelection = () => {
  commitValue()
  isOpen.value = false
}

const onClear = () => {
  draftStart.value = ''
  draftEnd.value = ''
  const empty = isRange.value ? [] : ''
  emit('update:modelValue', empty)
  emit('change', empty)
}
</script>

<style lang="scss" src="./date-picker.scss" />
