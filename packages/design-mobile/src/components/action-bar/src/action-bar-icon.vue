<template>
  <button type="button" class="wm-action-bar-icon" @click="emit('click', $event)">
    <wm-badge :dot="dot" :content="badge">
      <wm-icon v-if="icon" :name="icon" class="wm-action-bar-icon__icon" />
    </wm-badge>
    <span class="wm-action-bar-icon__text">
      <slot>{{ text }}</slot>
    </span>
  </button>
</template>

<script setup lang="ts">
import WmBadge from '../../badge'
import WmIcon from '../../icon'
import { wmActionBarIconProps } from './interface'

defineOptions({ name: 'WmActionBarIcon' })
defineProps(wmActionBarIconProps)
const emit = defineEmits<{ (e: 'click', evt: MouseEvent): void }>()
</script>
