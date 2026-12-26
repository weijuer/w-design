<template>
  <Transition name="wm-overlay-fade">
    <div
      v-show="show"
      class="wm-overlay"
      :class="{ 'is-blur': blur }"
      :style="{ zIndex }"
      @click="emit('click', $event)"
    >
      <slot></slot>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { wmOverlayEmits, wmOverlayProps } from './interface'

defineOptions({ name: 'WmOverlay' })
defineProps(wmOverlayProps)
const emit = defineEmits(wmOverlayEmits)
</script>

<style lang="scss" src="./overlay.scss" />
