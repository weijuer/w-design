<template>
  <div class="w-countdown">
    <div v-if="title || $slots.title" class="w-countdown__title">
      <slot name="title">{{ title }}</slot>
    </div>
    <div class="w-countdown__content">
      <span v-if="prefix" class="w-countdown__prefix">{{ prefix }}</span>
      <span class="w-countdown__value">{{ formatted }}</span>
      <span v-if="suffix" class="w-countdown__suffix">{{ suffix }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { countdownEmits, countdownProps } from './interface'

defineOptions({
  name: 'WCountdown'
})

const props = defineProps(countdownProps)
const emit = defineEmits(countdownEmits)

const getTargetMs = () =>
  props.value instanceof Date ? props.value.getTime() : Number(props.value)

const remainMs = ref(Math.max(0, getTargetMs() - Date.now()))
let timer: ReturnType<typeof setInterval> | undefined

const pad2 = (n: number) => String(n).padStart(2, '0')

const formatted = computed(() => {
  const totalSec = Math.floor(remainMs.value / 1000)
  const days = Math.floor(totalSec / 86400)
  const hours = Math.floor((totalSec % 86400) / 3600)
  const minutes = Math.floor((totalSec % 3600) / 60)
  const seconds = totalSec % 60

  return props.format
    .replace(/DD/g, pad2(days))
    .replace(/HH/g, pad2(hours + (props.format.includes('DD') ? 0 : days * 24)))
    .replace(/mm/g, pad2(minutes))
    .replace(/ss/g, pad2(seconds))
})

const stopTimer = () => {
  if (timer) {
    clearInterval(timer)
    timer = undefined
  }
}

const syncRemain = () => {
  const next = Math.max(0, getTargetMs() - Date.now())
  remainMs.value = next
  emit('change', next)
  if (next === 0) {
    stopTimer()
    emit('finish')
  }
}

const startTimer = () => {
  stopTimer()
  syncRemain()
  if (remainMs.value > 0 && typeof window !== 'undefined') {
    timer = setInterval(syncRemain, 1000)
  }
}

watch(() => props.value, startTimer)
onMounted(startTimer)
onBeforeUnmount(stopTimer)
</script>

<style lang="scss" src="./countdown.scss" />
