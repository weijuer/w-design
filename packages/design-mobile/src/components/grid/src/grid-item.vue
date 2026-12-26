<template>
  <div class="wm-grid-item" role="button" tabindex="0" @click="emit('click', $event)">
    <div class="wm-grid-item__content">
      <wm-badge :dot="dot" :content="badge">
        <slot name="icon">
          <wm-icon v-if="icon" :name="icon" class="wm-grid-item__icon" />
        </slot>
      </wm-badge>
      <span v-if="text || $slots.text" class="wm-grid-item__text">
        <slot name="text">{{ text }}</slot>
      </span>
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import WmBadge from '../../badge'
import WmIcon from '../../icon'
import { wmGridItemEmits, wmGridItemProps } from './interface'

defineOptions({ name: 'WmGridItem' })
defineProps(wmGridItemProps)
const emit = defineEmits(wmGridItemEmits)
</script>
