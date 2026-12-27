<template>
  <Transition name="w-toast-pop">
    <div
      v-if="modelValue"
      :id="id || undefined"
      class="w-toast"
      :class="[
        `w-toast--${resolvedColor}`,
        standalone ? `w-toast--${placement}` : '',
        { 'is-glass': glass, 'is-standalone': standalone }
      ]"
      role="status"
      aria-live="polite"
      @mouseenter="clearTimer"
      @mouseleave="startTimer"
    >
      <span class="w-toast__indicator" aria-hidden="true">
        <w-icon :name="iconName" />
      </span>

      <div class="w-toast__body">
        <div v-if="title" class="w-toast__title">{{ title }}</div>
        <div v-if="resolvedDescription || $slots.default" class="w-toast__desc">
          <slot>{{ resolvedDescription }}</slot>
        </div>
      </div>

      <div v-if="actionText || $slots.action" class="w-toast__action">
        <slot name="action">
          <button type="button" class="w-toast__action-btn" @click="emit('action')">
            {{ actionText }}
          </button>
        </slot>
      </div>

      <button
        v-if="closable"
        type="button"
        class="w-toast__close"
        aria-label="关闭提示"
        @click="onClose"
      >
        <w-icon name="close-outlined" />
      </button>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import WIcon from '../../icon'
import { type ToastColor, toastEmits, toastProps } from './interface'

defineOptions({ name: 'WToast' })

const props = defineProps(toastProps)
const emit = defineEmits(toastEmits)

let timer: ReturnType<typeof setTimeout> | undefined

const resolvedColor = computed<ToastColor>(() => {
  if (props.type === 'error') return 'danger'
  if (props.type) return props.type
  return props.color
})

const resolvedDescription = computed(() => props.description || props.message)

const iconName = computed(() => {
  const map: Record<string, string> = {
    success: 'check-outlined',
    warning: 'exclamation-outlined',
    danger: 'exclamation-outlined',
    info: 'info-outlined',
    primary: 'info-outlined',
    default: 'info-outlined'
  }
  return map[resolvedColor.value] ?? 'info-outlined'
})

const clearTimer = () => {
  if (timer) {
    clearTimeout(timer)
    timer = undefined
  }
}

const onClose = () => {
  clearTimer()
  emit('update:modelValue', false)
  emit('close')
}

const startTimer = () => {
  clearTimer()
  if (props.standalone && props.duration > 0) {
    timer = setTimeout(onClose, props.duration)
  }
}

onMounted(startTimer)
onBeforeUnmount(clearTimer)
</script>

<style lang="scss" src="./toast.scss" />
