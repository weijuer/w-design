<template>
  <div class="wm-steps" :class="`wm-steps--${direction}`">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { MOBILE_STEPS_KEY, wmStepsProps } from './interface'

defineOptions({ name: 'WmSteps' })
const props = defineProps(wmStepsProps)
const items = ref<number[]>([])

const register = (uid: number) => {
  if (!items.value.includes(uid)) {
    items.value.push(uid)
  }
}

const unregister = (uid: number) => {
  items.value = items.value.filter(id => id !== uid)
}

const getIndex = (uid: number) => items.value.indexOf(uid)

provide(MOBILE_STEPS_KEY, {
  active: computed(() => Number(props.active) || 0),
  direction: computed(() => props.direction),
  activeColor: computed(() => props.activeColor),
  inactiveColor: computed(() => props.inactiveColor),
  register,
  unregister,
  getIndex
})
</script>

<style lang="scss" src="./steps.scss" />
