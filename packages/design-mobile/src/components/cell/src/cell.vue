<template>
  <div
    class="wm-cell"
    :class="{
      'is-clickable': clickable || isLink,
      'is-center': center,
      'is-required': required,
      'has-border': border
    }"
    :role="clickable || isLink ? 'button' : undefined"
    :tabindex="clickable || isLink ? 0 : undefined"
    @click="emit('click', $event)"
  >
    <slot name="icon">
      <wm-icon v-if="icon" :name="icon" class="wm-cell__left-icon" />
    </slot>
    <div class="wm-cell__title">
      <slot name="title">{{ title }}</slot>
      <div v-if="label || $slots.label" class="wm-cell__label">
        <slot name="label">{{ label }}</slot>
      </div>
    </div>
    <div v-if="value !== '' || $slots.value || $slots.default" class="wm-cell__value">
      <slot name="value">
        <slot>{{ value }}</slot>
      </slot>
    </div>
    <slot name="right-icon">
      <wm-icon v-if="isLink" name="chevron-right" class="wm-cell__right-icon" />
    </slot>
  </div>
</template>

<script setup lang="ts">
import WmIcon from '../../icon'
import { wmCellEmits, wmCellProps } from './interface'

defineOptions({ name: 'WmCell' })

defineProps(wmCellProps)
const emit = defineEmits(wmCellEmits)
</script>

<style lang="scss" src="./cell.scss" />
