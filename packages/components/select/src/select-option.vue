<template>
  <li
    class="w-select__item w-select__item-option"
    :class="selectOptionClass"
    role="option"
    :aria-selected="isSelected"
    :aria-disabled="isDisabled"
    :tabindex="isDisabled ? -1 : 0"
    @click="onSelect(value!)"
    @keydown.enter.prevent="onSelect(value!)"
    @keydown.space.prevent="onSelect(value!)"
  >
    <span class="w-select__item-text">
      <slot>{{ label ?? value }}</slot>
    </span>
    <svg class="w-select__item-marker" viewBox="0 0 16 16">
      <path
        fill="none"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M2 8l4 4 8-8"
      />
    </svg>
  </li>
</template>

<script lang="ts">
export default {
  name: 'WSelectOption'
}
</script>

<script lang="ts" setup>
import { selectOptionEmits, selectOptionProps } from './interface'
import { useSelectOption } from './useSelectOption'

const props = defineProps(selectOptionProps)
const emit = defineEmits(selectOptionEmits)

const { selectOptionClass, isSelected, isDisabled, onSelect } = useSelectOption(props, emit)
</script>

<style src="./select-option.scss" lang="scss" />
