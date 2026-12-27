<template>
  <w-popover
    v-model="visible"
    :trigger="trigger"
    :placement="placement"
    :disabled="disabled"
    :show-arrow="false"
    :radius="radius"
    :backdrop="backdrop"
    :glass="glass"
    @open="emit('visible-change', true)"
    @close="emit('visible-change', false)"
  >
    <slot></slot>
    <template #content>
      <ul class="w-dropdown__menu" role="menu">
        <slot name="dropdown"></slot>
      </ul>
    </template>
  </w-popover>
</template>

<script setup lang="ts">
import { provide, ref } from 'vue'
import WPopover from '../../popover'
import { DROPDOWN_KEY, dropdownEmits, dropdownProps } from './interface'

defineOptions({
  name: 'WDropdown'
})

const props = defineProps(dropdownProps)
const emit = defineEmits(dropdownEmits)

const visible = ref(false)

const handleItemClick = (command: string | number) => {
  emit('command', command)
  if (props.hideOnClick) {
    visible.value = false
  }
}

provide(DROPDOWN_KEY, {
  handleItemClick
})
</script>

<style lang="scss" src="./dropdown.scss" />
