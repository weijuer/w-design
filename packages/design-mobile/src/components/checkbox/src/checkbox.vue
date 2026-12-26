<template>
  <label
    class="wm-checkbox"
    :class="{ 'is-checked': isChecked, 'is-disabled': isDisabled, [`is-${shape}`]: true }"
  >
    <input
      class="wm-checkbox__native"
      type="checkbox"
      :checked="isChecked"
      :disabled="isDisabled"
      @change="onToggle"
    />
    <span class="wm-checkbox__icon" aria-hidden="true">
      <wm-icon v-if="isChecked" name="check-outlined" />
    </span>
    <span v-if="$slots.default" class="wm-checkbox__label">
      <slot></slot>
    </span>
  </label>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import WmIcon from '../../icon'
import { MOBILE_CHECKBOX_GROUP_KEY, wmCheckboxEmits, wmCheckboxProps } from './interface'

defineOptions({ name: 'WmCheckbox' })
const props = defineProps(wmCheckboxProps)
const emit = defineEmits(wmCheckboxEmits)
const group = inject(MOBILE_CHECKBOX_GROUP_KEY, null)

const isDisabled = computed(() => Boolean(props.disabled || group?.disabled.value))
const isChecked = computed(() =>
  group ? group.modelValue.value.includes(props.name) : props.modelValue
)

const onToggle = () => {
  if (isDisabled.value) return
  if (group) {
    group.toggleValue(props.name)
    return
  }
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<style lang="scss" src="./checkbox.scss" />
