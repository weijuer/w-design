<template>
  <div
    class="wm-step"
    :class="[
      `wm-step--${direction}`,
      {
        'is-finish': status === 'finish',
        'is-process': status === 'process',
        'is-waiting': status === 'waiting'
      }
    ]"
  >
    <div class="wm-step__circle-container">
      <span
        class="wm-step__dot"
        :style="
          status !== 'waiting'
            ? { backgroundColor: activeColor, borderColor: activeColor }
            : undefined
        "
      />
      <span
        class="wm-step__line"
        :style="status === 'finish' ? { backgroundColor: activeColor } : undefined"
      />
    </div>
    <div
      class="wm-step__title"
      :style="
        status === 'process'
          ? { color: activeColor }
          : status === 'waiting'
            ? { color: inactiveColor }
            : undefined
      "
    >
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, getCurrentInstance, inject, onBeforeUnmount, onMounted } from 'vue'
import { MOBILE_STEPS_KEY } from './interface'

defineOptions({ name: 'WmStep' })
const ctx = inject(MOBILE_STEPS_KEY, null)
const uid = getCurrentInstance()?.uid ?? 0

onMounted(() => ctx?.register(uid))
onBeforeUnmount(() => ctx?.unregister(uid))

const index = computed(() => ctx?.getIndex(uid) ?? -1)
const direction = computed(() => ctx?.direction.value ?? 'horizontal')
const activeColor = computed(() => ctx?.activeColor.value ?? 'var(--color-primary, #4827ec)')
const inactiveColor = computed(() => ctx?.inactiveColor.value ?? 'var(--w-text-secondary, #969799)')

const status = computed<'finish' | 'process' | 'waiting'>(() => {
  const active = ctx?.active.value ?? 0
  if (index.value < active) return 'finish'
  if (index.value === active) return 'process'
  return 'waiting'
})
</script>
