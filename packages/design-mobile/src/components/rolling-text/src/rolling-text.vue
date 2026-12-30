<template>
  <div
    class="wm-rolling-text"
    :class="{ 'is-glass': glass, 'is-rolling': rolling }"
    :style="{ '--wm-rolling-height': `${height}px` }"
    :aria-label="String(targetNum)"
  >
    <div v-for="(item, idx) in digitColumns" :key="idx" class="wm-rolling-text__item">
      <div class="wm-rolling-text__stack" :style="getStackStyle(idx)">
        <span v-for="(digit, dIdx) in item.digits" :key="dIdx" class="wm-rolling-text__digit">
          {{ digit }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { wmRollingTextEmits, wmRollingTextProps } from './interface'

defineOptions({ name: 'WmRollingText' })

const props = defineProps(wmRollingTextProps)
const emit = defineEmits(wmRollingTextEmits)

const rolling = ref(false)
const active = ref(false)

const targetStr = computed(() => String(Math.max(0, Math.floor(props.targetNum))))
const startStr = computed(() =>
  String(Math.max(0, Math.floor(props.startNum))).padStart(targetStr.value.length, '0')
)

const digitColumns = computed(() => {
  const len = targetStr.value.length
  return Array.from({ length: len }, (_, i) => {
    const startDigit = Number(startStr.value[i] ?? 0)
    const targetDigit = Number(targetStr.value[i] ?? 0)
    const digits: number[] = []
    const steps = 10 + ((targetDigit - startDigit + 10) % 10)
    for (let s = 0; s <= steps; s++) {
      digits.push(props.direction === 'down' ? (startDigit + s) % 10 : (startDigit - s + 20) % 10)
    }
    if (props.direction === 'up') digits.reverse()
    return { digits, targetIndex: props.direction === 'down' ? digits.length - 1 : 0 }
  })
})

const getStackStyle = (idx: number) => {
  const col = digitColumns.value[idx]
  const total = digitColumns.value.length
  const orderIdx = props.stopOrder === 'rtl' ? total - 1 - idx : idx
  const delay = orderIdx * 90
  const targetOffset = active.value
    ? col.targetIndex * props.height
    : props.direction === 'down'
      ? 0
      : (col.digits.length - 1) * props.height

  return {
    transform: `translateY(-${targetOffset}px)`,
    transition: active.value
      ? `transform ${props.duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`
      : 'none'
  }
}

const start = () => {
  active.value = false
  rolling.value = true
  if (typeof requestAnimationFrame !== 'undefined') {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        active.value = true
        setTimeout(
          () => {
            rolling.value = false
            emit('finish')
          },
          props.duration + digitColumns.value.length * 90
        )
      })
    })
  } else {
    active.value = true
    rolling.value = false
  }
}

const reset = () => {
  active.value = false
  rolling.value = false
}

watch(
  () => props.targetNum,
  () => {
    if (props.autoStart) start()
  }
)

onMounted(() => {
  if (props.autoStart) start()
})

defineExpose({ start, reset })
</script>

<style lang="scss" src="./rolling-text.scss" />
