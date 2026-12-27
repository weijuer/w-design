<template>
  <Teleport :to="to">
    <Transition name="w-sheet-slide">
      <div
        v-if="modelValue"
        class="w-sheet"
        :class="[`w-sheet--${side}`, { 'is-glass': glass, 'is-solid': !glass }]"
        :style="{ zIndex: dynamicZIndex }"
        role="dialog"
        aria-modal="true"
        :aria-label="title || 'Sheet'"
      >
        <div v-if="mask" class="w-sheet__mask" @click="onMaskClick" />
        <div class="w-sheet__panel" :style="panelStyle">
          <div
            v-if="showHandle && (side === 'bottom' || side === 'top')"
            class="w-sheet__handle"
            aria-hidden="true"
          />

          <header v-if="title || description || closable || $slots.header" class="w-sheet__header">
            <div class="w-sheet__header-main">
              <slot name="header">
                <h3 v-if="title" class="w-sheet__title">{{ title }}</h3>
                <p v-if="description" class="w-sheet__description">{{ description }}</p>
              </slot>
            </div>
            <button
              v-if="closable"
              type="button"
              class="w-sheet__close"
              aria-label="关闭"
              @click="close"
            >
              <w-icon name="close-outlined" />
            </button>
          </header>

          <div class="w-sheet__body">
            <slot />
          </div>

          <footer v-if="showFooter || $slots.footer" class="w-sheet__footer">
            <slot name="footer">
              <w-button type="default" @click="onCancel">{{ cancelText }}</w-button>
              <w-button type="primary" @click="onOk">{{ okText }}</w-button>
            </slot>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useZIndex } from '@w-design/hooks'
import WButton from '../../button'
import WIcon from '../../icon'
import { sheetEmits, sheetProps } from './interface'

defineOptions({ name: 'WSheet' })

const props = defineProps(sheetProps)
const emit = defineEmits(sheetEmits)
const { nextZIndex } = useZIndex(props.zIndex)
const dynamicZIndex = ref(props.zIndex)

const verticalSizes: Record<string, string> = {
  sm: '36vh',
  md: '52vh',
  lg: '78vh',
  auto: 'auto'
}

const horizontalSizes: Record<string, string> = {
  sm: '320px',
  md: '420px',
  lg: '560px',
  auto: 'auto'
}

const panelStyle = computed(() => {
  const isVertical = props.side === 'bottom' || props.side === 'top'
  if (typeof props.size === 'number') {
    return isVertical ? { height: `${props.size}px` } : { width: `${props.size}px` }
  }
  const map = isVertical ? verticalSizes : horizontalSizes
  const val = map[props.size] ?? props.size
  return isVertical ? { height: val, maxHeight: '92vh' } : { width: val, maxWidth: '94vw' }
})

const close = () => {
  emit('update:modelValue', false)
  emit('close')
}

const onMaskClick = () => {
  if (props.maskClosable) close()
}

const onCancel = () => {
  emit('cancel')
  close()
}

const onOk = () => {
  emit('ok')
}

const onKeydown = (e: KeyboardEvent) => {
  if (props.closeOnEsc && props.modelValue && e.key === 'Escape') {
    close()
  }
}

watch(
  () => props.modelValue,
  val => {
    if (val) {
      dynamicZIndex.value = nextZIndex()
      emit('open')
    }
    if (typeof window !== 'undefined') {
      if (val && props.closeOnEsc) {
        window.addEventListener('keydown', onKeydown)
      } else {
        window.removeEventListener('keydown', onKeydown)
      }
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeydown)
  }
})

defineExpose({ close })
</script>

<style lang="scss" src="./sheet.scss" />
