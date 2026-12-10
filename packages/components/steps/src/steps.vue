<template>
  <div class="w-steps" :class="[`w-steps--${direction}`]" role="list">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { provide, toRefs } from 'vue'
import { STEPS_KEY, stepsProps } from './interface'

defineOptions({
  name: 'WSteps'
})

const props = defineProps(stepsProps)
const { active, direction, finishStatus, processStatus } = toRefs(props)
let stepSeed = 0

provide(STEPS_KEY, {
  active,
  direction,
  finishStatus,
  processStatus,
  registerStep: () => stepSeed++
})
</script>

<style lang="scss" src="./steps.scss" />
