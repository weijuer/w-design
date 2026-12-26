<template>
  <Teleport :to="teleport">
    <wm-overlay v-if="overlay" :show="show" :z-index="activeZIndex - 1" @click="onOverlayClick" />
    <Transition :name="`wm-popup-${position}`">
      <div
        v-show="show"
        class="wm-popup"
        :class="[
          `wm-popup--${position}`,
          {
            'is-round': round,
            'is-safe-bottom': safeAreaInsetBottom && position === 'bottom',
            'is-glass': glass
          }
        ]"
        :style="{ zIndex: activeZIndex }"
        role="dialog"
        aria-modal="true"
      >
        <button
          v-if="closeable"
          type="button"
          class="wm-popup__close"
          aria-label="关闭弹层"
          @click="close"
        >
          <wm-icon name="close-outlined" />
        </button>
        <slot></slot>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { useZIndex } from '@w-design/hooks'
import WmIcon from '../../icon'
import WmOverlay from '../../overlay'
import { wmPopupEmits, wmPopupProps } from './interface'

defineOptions({ name: 'WmPopup' })
const props = defineProps(wmPopupProps)
const emit = defineEmits(wmPopupEmits)
const { nextZIndex } = useZIndex(props.zIndex)
const activeZIndex = ref(props.zIndex)
let prevBodyOverflow: string | null = null

const close = () => {
  emit('update:show', false)
  emit('close')
}

const onOverlayClick = () => {
  if (props.closeOnClickOverlay) close()
}

const onPopstate = () => {
  if (props.show && props.closeOnPopstate) {
    close()
  }
}

const restoreScroll = () => {
  if (typeof document !== 'undefined' && prevBodyOverflow !== null) {
    document.body.style.overflow = prevBodyOverflow
    prevBodyOverflow = null
  }
}

watch(
  () => props.show,
  val => {
    if (val) {
      activeZIndex.value = nextZIndex()
      emit('open')
      if (props.lockScroll && typeof document !== 'undefined' && prevBodyOverflow === null) {
        prevBodyOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
      }
      if (props.closeOnPopstate && typeof window !== 'undefined') {
        window.addEventListener('popstate', onPopstate)
      }
    } else {
      restoreScroll()
      if (typeof window !== 'undefined') {
        window.removeEventListener('popstate', onPopstate)
      }
    }
  }
)

onBeforeUnmount(() => {
  restoreScroll()
  if (typeof window !== 'undefined') {
    window.removeEventListener('popstate', onPopstate)
  }
})
</script>

<style lang="scss" src="./popup.scss" />
