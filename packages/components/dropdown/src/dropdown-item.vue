<template>
  <li v-if="divided" class="w-dropdown__divider" role="separator"></li>
  <li
    class="w-dropdown__item"
    :class="{ 'is-disabled': disabled }"
    role="menuitem"
    :aria-disabled="disabled"
    :tabindex="disabled ? -1 : 0"
    @click="onClick"
    @keydown.enter.prevent="onClick"
  >
    <w-icon v-if="icon" class="w-dropdown__icon" :name="icon" />
    <slot></slot>
  </li>
</template>

<script setup lang="ts">
import { inject } from 'vue'
import WIcon from '../../icon'
import { DROPDOWN_KEY, dropdownItemProps } from './interface'

defineOptions({
  name: 'WDropdownItem'
})

const props = defineProps(dropdownItemProps)
const dropdown = inject(DROPDOWN_KEY, undefined)

const onClick = () => {
  if (props.disabled) return
  dropdown?.handleItemClick(props.command)
}
</script>
