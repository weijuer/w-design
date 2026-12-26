<template>
  <wm-popup
    :show="show"
    position="center"
    round
    :glass="glass"
    :close-on-click-overlay="false"
    @update:show="emit('update:show', $event)"
  >
    <div class="wm-dialog">
      <div v-if="title" class="wm-dialog__header">{{ title }}</div>
      <div class="wm-dialog__content">
        <slot>
          <p class="wm-dialog__message">{{ message }}</p>
        </slot>
      </div>
      <div class="wm-dialog__footer">
        <button
          v-if="showCancelButton"
          type="button"
          class="wm-dialog__btn wm-dialog__cancel"
          @click="onCancel"
        >
          {{ cancelButtonText }}
        </button>
        <button
          v-if="showConfirmButton"
          type="button"
          class="wm-dialog__btn wm-dialog__confirm"
          @click="onConfirm"
        >
          {{ confirmButtonText }}
        </button>
      </div>
    </div>
  </wm-popup>
</template>

<script setup lang="ts">
import WmPopup from '../../popup'
import { wmDialogEmits, wmDialogProps } from './interface'

defineOptions({ name: 'WmDialog' })
defineProps(wmDialogProps)
const emit = defineEmits(wmDialogEmits)

const onCancel = () => {
  emit('update:show', false)
  emit('cancel')
}

const onConfirm = () => {
  emit('update:show', false)
  emit('confirm')
}
</script>

<style lang="scss" src="./dialog.scss" />
