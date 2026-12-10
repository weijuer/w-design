<template>
  <li role="menu-item" :class="menuItemClass" @click="onSelect(value || name)">
    <a href="javascript:;" :class="['w-menu__item-link', icon ? 'has-icon' : '']">
      <slot name="start">
        <w-icon class="w-button__icon-left" v-if="icon" :name="icon" />
      </slot>
      <span class="w-menu__text">
        <slot>{{ label || title }}</slot>
      </span>
      <slot name="end"></slot>
    </a>
  </li>
</template>

<script lang="ts">
export default {
  name: 'WMenuItem'
}
</script>

<script setup lang="ts">
import { menuItemEmits, menuItemProps } from './interface'
import { useMenuItem } from './useMenuItem'
import WIcon from '../../icon'

const props = defineProps(menuItemProps)
const emit = defineEmits(menuItemEmits)

const { menuItemClass, onSelect } = useMenuItem(props, emit)
</script>
