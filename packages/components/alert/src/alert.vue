<template>
  <transition name="fade-out">
    <div v-if="isActive" class="w-alert" :class="alertClass" role="alert">
      <div class="w-alert__header">
        <div class="w-alert__title">
          <div v-if="showIcon" class="w-alert__icon">
            <slot name="icon">
              <w-icon :name="alertIconName" />
            </slot>
          </div>
          <div class="w-alert__title-text">
            <slot v-if="!title && !$slots.description"></slot>
            <template v-else>{{ title }}</template>
          </div>
        </div>
        <button
          v-if="closable"
          type="button"
          class="w-alert__close-btn"
          aria-label="Close"
          @click="onClose"
        >
          <w-icon name="close-outlined" />
        </button>
      </div>
      <div
        v-if="description || $slots.description || (title && $slots.default)"
        class="w-alert__description"
      >
        <slot name="description">
          {{ description }}
          <slot v-if="title"></slot>
        </slot>
      </div>
    </div>
  </transition>
</template>

<script lang="ts" setup>
import WIcon from '../../icon'
import { alertEmits, alertProps } from './interface'
import { useAlert } from './useAlert'

defineOptions({
  name: 'WAlert'
})

const props = defineProps(alertProps)
const emit = defineEmits(alertEmits)

const { isActive, alertClass, alertIconName, onClose } = useAlert(props, emit)
</script>

<style src="./alert.scss" lang="scss" />
