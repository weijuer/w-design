<template>
  <Transition name="w-notification-fade" @after-leave="onAfterLeave">
    <div
      v-show="visible"
      :id="id"
      class="w-notification"
      :class="[`w-notification--${type}`, `is-${position}`, { 'is-glass': glass }]"
      :style="positionStyle"
      role="alert"
      @mouseenter="clearTimer"
      @mouseleave="startTimer"
    >
      <w-icon class="w-notification__icon" :name="iconName" />
      <div class="w-notification__body">
        <div v-if="title" class="w-notification__title">{{ title }}</div>
        <div class="w-notification__content">
          <slot>{{ message }}</slot>
        </div>
      </div>
      <button
        v-if="closable"
        type="button"
        class="w-notification__close"
        aria-label="Close"
        @click="close"
      >
        <w-icon name="close-outlined" />
      </button>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import WIcon from '../../icon'
import { notificationEmits, notificationProps } from './interface'

defineOptions({
  name: 'WNotification'
})

const props = defineProps(notificationProps)
const emit = defineEmits(notificationEmits)

const visible = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const iconName = computed(() => {
  switch (props.type) {
    case 'success':
      return 'check-outlined'
    case 'warning':
    case 'error':
      return 'exclamation-outlined'
    default:
      return 'info-outlined'
  }
})

const positionStyle = computed(() => {
  const isTop = props.position.startsWith('top')
  return isTop ? { top: `${props.offset}px` } : { bottom: `${props.offset}px` }
})

const clearTimer = () => {
  if (timer) {
    clearTimeout(timer)
    timer = undefined
  }
}

const close = () => {
  clearTimer()
  visible.value = false
  props.onClose?.()
  emit('close')
}

const startTimer = () => {
  clearTimer()
  if (props.duration > 0) {
    timer = setTimeout(close, props.duration)
  }
}

const onAfterLeave = () => {
  emit('destroy')
}

onMounted(() => {
  visible.value = true
  startTimer()
})

onBeforeUnmount(() => {
  clearTimer()
})

defineExpose({
  close,
  visible
})
</script>

<style lang="scss" src="./notification.scss" />
