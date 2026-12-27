<template>
  <Teleport :to="props.to">
    <Transition name="modal">
      <div
        v-if="props.modelValue"
        class="w-modal"
        ref="_ref"
        :class="modalClass"
        :style="{ zIndex: dynamicZIndex }"
        :data-open="modelValue"
        :data-dismissable="dismissable"
      >
        <div class="w-modal__overlay" @click="onOverlayClick"></div>
        <div
          class="w-modal__content"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? titleId : undefined"
          :style="[modalStyle, bodyStyle]"
        >
          <button
            v-if="closable"
            type="button"
            class="w-modal__close-btn"
            aria-label="关闭弹窗"
            @click="onCancel"
          >
            <w-icon name="close-outlined" />
          </button>
          <slot name="header">
            <header v-if="title" :id="titleId" class="w-modal__header">
              {{ title }}
            </header>
          </slot>

          <div class="w-modal__body">
            <Content v-if="typeof content === 'function'" :render="content" />
            <slot v-else>{{ content }}</slot>
          </div>

          <slot name="footer">
            <footer class="w-modal__footer">
              <w-button type="default" @click="onCancel">{{ cancelText }}</w-button>
              <w-button :type="okType" :loading="confirmLoading" @click="onOk">
                {{ okText }}
              </w-button>
            </footer>
          </slot>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script lang="ts" setup>
import { WButton } from '../../button'
import WIcon from '../../icon'
import { useId } from '../../_utils'
import { modalEmits, modalProps } from './interface'
import { useModal } from './useModal'
import Content from './content'

defineOptions({
  name: 'WModal',
  inheritAttrs: false
})

const props = defineProps(modalProps)
const emit = defineEmits(modalEmits)
const titleId = `w-modal-title-${useId()}`

const { _ref, dynamicZIndex, modalClass, modalStyle, onOk, onCancel, onOverlayClick } = useModal(
  props,
  emit
)
</script>

<style src="./modal.scss" lang="scss" />
