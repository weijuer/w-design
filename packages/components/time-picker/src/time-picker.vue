<template>
  <div class="w-time-picker" :class="{ 'is-disabled': disabled, 'is-glass': glass }">
    <label v-if="label" class="w-time-picker__label" :for="inputId">{{ label }}</label>
    <div
      ref="triggerRef"
      class="w-time-picker__control"
      :class="{ 'is-open': isOpen }"
      @click="toggleOpen"
    >
      <input
        :id="inputId"
        class="w-time-picker__input"
        type="text"
        readonly
        :value="modelValue"
        placeholder="请选择时间"
        :disabled="disabled"
        :aria-expanded="isOpen"
      />
      <button
        v-if="clearable && modelValue && !disabled && !readonly"
        type="button"
        class="w-time-picker__clear"
        aria-label="Clear time"
        @click.stop="onClear"
      >
        <w-icon name="close-outlined" size="small" />
      </button>
      <span class="w-time-picker__icon" aria-hidden="true">
        <svg
          viewBox="0 0 16 16"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
        >
          <circle cx="8" cy="8" r="6" />
          <path d="M8 4.5V8l2.5 1.5" />
        </svg>
      </span>
    </div>

    <Teleport :to="teleportTarget">
      <Transition name="w-time-picker-fade">
        <div
          v-if="isOpen"
          ref="panelRef"
          class="w-time-picker__panel"
          :class="{ 'is-glass': glass }"
          :style="panelStyle"
          role="dialog"
          aria-label="选择时间"
        >
          <div class="w-time-picker__col-headers" aria-hidden="true">
            <span>时</span>
            <span>分</span>
          </div>
          <div class="w-time-picker__columns">
            <div class="w-time-picker__col" role="listbox" aria-label="小时">
              <button
                v-for="h in hours"
                :key="h"
                type="button"
                class="w-time-picker__item"
                :class="{ 'is-selected': h === selectedHour }"
                @click="pickHour(h)"
              >
                {{ h }}
              </button>
            </div>
            <div class="w-time-picker__col" role="listbox" aria-label="分钟">
              <button
                v-for="m in minutes"
                :key="m"
                type="button"
                class="w-time-picker__item"
                :class="{
                  'is-selected': m === selectedMinute,
                  'is-disabled': isTimeDisabled(selectedHour, m)
                }"
                :disabled="isTimeDisabled(selectedHour, m)"
                @click="pickMinute(m)"
              >
                {{ m }}
              </button>
            </div>
          </div>
          <div class="w-time-picker__footer">
            <button type="button" class="w-time-picker__now-btn" @click="selectNow">此刻</button>
            <button type="button" class="w-time-picker__ok-btn" @click="confirmTime">确定</button>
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
import { timePickerEmits, timePickerProps } from './interface'

defineOptions({
  name: 'WTimePicker'
})

const props = defineProps(timePickerProps)
const emit = defineEmits(timePickerEmits)
const inputId = `w-time-${useId()}`

const triggerRef = ref<HTMLElement | null>(null)
const panelRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)

const { teleportTarget, panelStyle } = useFloatingPopup(triggerRef, panelRef, isOpen, {
  minWidth: 200
})

const pad2 = (n: number) => String(n).padStart(2, '0')
const parseTime = (val: string) => {
  const m = /^(\d{2}):(\d{2})/.exec(val)
  return m ? { hour: m[1], minute: m[2] } : { hour: '09', minute: '00' }
}

const initial = parseTime(props.modelValue)
const selectedHour = ref(initial.hour)
const selectedMinute = ref(initial.minute)

watch(
  () => props.modelValue,
  val => {
    if (val) {
      const parsed = parseTime(val)
      selectedHour.value = parsed.hour
      selectedMinute.value = parsed.minute
    }
  }
)

const hours = Array.from({ length: 24 }, (_, i) => pad2(i))
const minuteStep = computed(() => {
  const s = Number(props.step)
  if (!Number.isFinite(s) || s < 60) return 1
  return Math.min(30, Math.max(1, Math.round(s / 60)))
})

const minutes = computed(() => {
  const list: string[] = []
  for (let i = 0; i < 60; i += minuteStep.value) {
    list.push(pad2(i))
  }
  return list
})

const isTimeDisabled = (h: string, m: string) => {
  const val = `${h}:${m}`
  if (props.min && val < props.min) return true
  if (props.max && val > props.max) return true
  return false
}

const emitCurrent = () => {
  const val = `${selectedHour.value}:${selectedMinute.value}`
  if (isTimeDisabled(selectedHour.value, selectedMinute.value)) return
  emit('update:modelValue', val)
  emit('change', val)
}

const toggleOpen = () => {
  if (props.disabled || props.readonly) return
  isOpen.value = !isOpen.value
}

const pickHour = (h: string) => {
  selectedHour.value = h
  emitCurrent()
}

const pickMinute = (m: string) => {
  if (isTimeDisabled(selectedHour.value, m)) return
  selectedMinute.value = m
  emitCurrent()
}

const selectNow = () => {
  const now = new Date()
  const h = pad2(now.getHours())
  const m = pad2(now.getMinutes())
  selectedHour.value = h
  selectedMinute.value = m
  emitCurrent()
  isOpen.value = false
}

const confirmTime = () => {
  emitCurrent()
  isOpen.value = false
}

const onClear = () => {
  emit('update:modelValue', '')
  emit('change', '')
}
</script>

<style lang="scss" src="./time-picker.scss" />
