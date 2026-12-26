<template>
  <Teleport :to="to">
    <Transition name="w-drawer-fade">
      <div
        v-if="!destroyOnClose || modelValue"
        v-show="modelValue"
        class="w-drawer"
        :class="[
          `w-drawer--${placement}`,
          { 'is-open': modelValue, 'is-glass': glass, 'is-solid': !glass }
        ]"
        :style="{ zIndex: dynamicZIndex }"
        role="dialog"
        aria-modal="true"
        :aria-label="title || 'Drawer'"
      >
        <div v-if="mask" class="w-drawer__mask" @click="onMaskClick"></div>
        <div class="w-drawer__panel" :style="panelStyle">
          <header v-if="title || closable || $slots.header" class="w-drawer__header">
            <slot name="header">
              <span class="w-drawer__title">{{ title }}</span>
            </slot>
            <w-button
              v-if="closable"
              class="w-drawer__close"
              plain
              round
              icon="close-outlined"
              aria-label="Close"
              @click="close"
            />
          </header>

          <div class="w-drawer__body">
            <slot></slot>
          </div>

          <footer v-if="showFooter || $slots.footer" class="w-drawer__footer">
            <slot name="footer">
              <w-button type="default" @click="onCancel">{{ cancelText }}</w-button>
              <w-button type="primary" :loading="confirmLoading" @click="onOk">
                {{ okText }}
              </w-button>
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
import { drawerEmits, drawerProps } from './interface'

defineOptions({
  name: 'WDrawer'
})

const props = defineProps(drawerProps)
const emit = defineEmits(drawerEmits)
const { nextZIndex } = useZIndex(props.zIndex)
const dynamicZIndex = ref(props.zIndex)

const normalizedSize = computed(() =>
  typeof props.size === 'number' ? `${props.size}px` : props.size
)

const panelStyle = computed(() => {
  const isHorizontal = props.placement === 'left' || props.placement === 'right'
  return isHorizontal
    ? { width: normalizedSize.value, maxWidth: '100vw' }
    : { height: normalizedSize.value, maxHeight: '100vh' }
})

const close = () => {
  emit('update:modelValue', false)
  emit('close')
}

const onMaskClick = () => {
  if (props.maskClosable) {
    close()
  }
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

defineExpose({
  close
})
</script>

<style lang="scss" src="./drawer.scss" />
