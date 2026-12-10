<template>
  <div
    class="w-step-item"
    :class="[`is-${currentStatus}`]"
    role="listitem"
    :aria-current="currentStatus === 'process' ? 'step' : undefined"
  >
    <div class="w-step-item__head">
      <div class="w-step-item__icon">
        <slot name="icon">
          <w-icon v-if="icon" :name="icon" />
          <w-icon v-else-if="currentStatus === 'finish'" name="check-outlined" />
          <w-icon v-else-if="currentStatus === 'error'" name="close-outlined" />
          <span v-else>{{ index + 1 }}</span>
        </slot>
      </div>
      <div class="w-step-item__line"></div>
    </div>
    <div class="w-step-item__main">
      <div class="w-step-item__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="description || $slots.description" class="w-step-item__description">
        <slot name="description">{{ description }}</slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import WIcon from '../../icon'
import { STEPS_KEY, type StepStatus, stepItemProps } from './interface'

defineOptions({
  name: 'WStep'
})

const props = defineProps(stepItemProps)
const stepsContext = inject(STEPS_KEY, undefined)
const index = stepsContext ? stepsContext.registerStep() : 0

const currentStatus = computed<StepStatus>(() => {
  if (props.status) return props.status
  if (!stepsContext) return 'wait'
  const active = stepsContext.active.value
  if (index < active) return stepsContext.finishStatus.value
  if (index === active) return stepsContext.processStatus.value
  return 'wait'
})
</script>
