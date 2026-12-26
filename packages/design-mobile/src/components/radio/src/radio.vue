<template>
  <label class="wm-radio" :class="{ 'is-checked': isChecked, 'is-disabled': isDisabled }">
    <input
      class="wm-radio__native"
      type="radio"
      :checked="isChecked"
      :disabled="isDisabled"
      @change="onSelect"
    />
    <span class="wm-radio__icon" aria-hidden="true">
      <wm-icon v-if="isChecked" name="check-outlined" />
    </span>
    <span v-if="$slots.default" class="wm-radio__label">
      <slot></slot>
    </span>
  </label>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import WmIcon from '../../icon'
import { MOBILE_RADIO_GROUP_KEY, wmRadioProps } from './interface'

defineOptions({ name: 'WmRadio' })
const props = defineProps(wmRadioProps)
const group = inject(MOBILE_RADIO_GROUP_KEY, null)

const isDisabled = computed(() => Boolean(props.disabled || group?.disabled.value))
const isChecked = computed(() => group?.modelValue.value === props.name)

const onSelect = () => {
  if (isDisabled.value) return
  group?.updateValue(props.name)
}
</script>

<style lang="scss" src="./radio.scss" />
