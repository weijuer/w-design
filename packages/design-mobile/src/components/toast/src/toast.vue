<template>
  <Transition name="wm-fade">
    <div
      v-if="show"
      class="wm-toast"
      :class="[`wm-toast--${position}`, { 'is-icon': type !== 'text' }]"
      role="status"
      aria-live="polite"
    >
      <wm-loading v-if="type === 'loading'" size="28" color="#ffffff" />
      <wm-icon v-else-if="type === 'success'" name="check-outlined" class="wm-toast__icon" />
      <wm-icon v-else-if="type === 'fail'" name="close-outlined" class="wm-toast__icon" />
      <div v-if="message !== ''" class="wm-toast__text">{{ message }}</div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import WmIcon from '../../icon'
import WmLoading from '../../loading'
import { wmToastProps } from './interface'

defineOptions({ name: 'WmToast' })
defineProps(wmToastProps)
</script>

<style lang="scss" src="./toast.scss" />
