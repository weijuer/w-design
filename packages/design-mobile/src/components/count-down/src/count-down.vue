<template>
  <div class="wm-count-down">
    <slot :time-data="timeData">{{ formatted }}</slot>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { type CountDownTimeData, wmCountDownEmits, wmCountDownProps } from './interface'

defineOptions({ name: 'WmCountDown' })
const props = defineProps(wmCountDownProps)
const emit = defineEmits(wmCountDownEmits)

const remain = ref(Math.max(0, props.time))
let timer: ReturnType<typeof setInterval> | null = null

const timeData = computed<CountDownTimeData>(() => {
  const total = Math.max(0, remain.value)
  const days = Math.floor(total / 86400000)
  const hours = Math.floor((total % 86400000) / 3600000)
  const minutes = Math.floor((total % 3600000) / 60000)
  const seconds = Math.floor((total % 60000) / 1000)
  const milliseconds = total % 1000
  return { days, hours, minutes, seconds, milliseconds }
})

const pad = (n: number, len = 2) => String(n).padStart(len, '0')

const formatted = computed(() => {
  const t = timeData.value
  return props.format
    .replace('DD', pad(t.days))
    .replace('HH', pad(t.hours))
    .replace('mm', pad(t.minutes))
    .replace('ss', pad(t.seconds))
    .replace('SSS', pad(t.milliseconds, 3))
})

const pause = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

const start = () => {
  pause()
  if (remain.value <= 0) return
  const step = props.millisecond ? 50 : 1000
  timer = setInterval(() => {
    remain.value = Math.max(0, remain.value - step)
    emit('change', timeData.value)
    if (remain.value === 0) {
      pause()
      emit('finish')
    }
  }, step)
}

const reset = (newTime = props.time) => {
  pause()
  remain.value = Math.max(0, newTime)
  if (props.autoStart) start()
}

watch(
  () => props.time,
  val => reset(val)
)

onMounted(() => {
  if (props.autoStart) start()
})

onBeforeUnmount(pause)
defineExpose({ start, pause, reset })
</script>

<style lang="scss" src="./count-down.scss" />
