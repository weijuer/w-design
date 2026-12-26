<template>
  <Transition name="w-message-fade" @after-leave="onAfterLeave">
    <div
      v-show="visible"
      :id="id"
      class="w-message"
      :class="[`w-message--${type}`, { 'is-glass': glass }]"
      :style="{ top: `${offset}px` }"
      role="status"
      aria-live="polite"
      @mouseenter="clearTimer"
      @mouseleave="startTimer"
    >
      <w-icon class="w-message__icon" :name="iconName" />
      <span class="w-message__content">
        <slot>{{ message }}</slot>
      </span>
      <button
        v-if="closable"
        type="button"
        class="w-message__close"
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
import { messageEmits, messageProps } from './interface'

defineOptions({
  name: 'WMessage'
})

const props = defineProps(messageProps)
const emit = defineEmits(messageEmits)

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
    timer = setTimeout(() => {
      close()
    }, props.duration)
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

<style lang="scss" src="./message.scss" />
