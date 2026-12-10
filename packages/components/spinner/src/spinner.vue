<template>
  <div
    class="w-spinner"
    :class="spinnerClass"
    :style="color ? { '--w-spinner-color': color } : undefined"
  >
    <div class="w-spinner__spinner"></div>
    <span v-if="label" class="w-spinner__label">{{ label }}</span>
  </div>
</template>

<script lang="ts">
export default {
  name: 'WSpinner'
}
</script>

<script lang="ts" setup>
import { spinnerEmits, spinnerProps } from './interface'
import { useSpinner } from './useSpinner'

const props = defineProps(spinnerProps)
const emit = defineEmits(spinnerEmits)

const { spinnerClass } = useSpinner(props, emit)
</script>

<style src="./spinner.scss" lang="scss" />
