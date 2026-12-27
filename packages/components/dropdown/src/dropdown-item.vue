<template>
  <li v-if="divided" class="w-dropdown__divider" role="separator"></li>
  <li
    class="w-dropdown__item"
    :class="[`w-dropdown__item--${color}`, { 'is-disabled': disabled }]"
    role="menuitem"
    :aria-disabled="disabled"
    :tabindex="disabled ? -1 : 0"
    @click="onClick"
    @keydown.enter.prevent="onClick"
  >
    <w-icon v-if="icon" class="w-dropdown__icon" :name="icon" />
    <div class="w-dropdown__item-main">
      <div class="w-dropdown__item-title">
        <slot></slot>
      </div>
      <div v-if="description" class="w-dropdown__item-desc">{{ description }}</div>
    </div>
    <kbd v-if="shortcut" class="w-dropdown__shortcut">{{ shortcut }}</kbd>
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
