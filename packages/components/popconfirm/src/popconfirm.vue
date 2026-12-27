<template>
  <w-popover
    v-model="visible"
    trigger="click"
    :placement="placement"
    :disabled="disabled"
    :offset="offset"
    :show-arrow="showArrow"
    :glass="glass"
  >
    <slot></slot>
    <template #content>
      <div class="w-popconfirm">
        <div class="w-popconfirm__main">
          <slot name="icon">
            <w-icon v-if="icon" class="w-popconfirm__icon" :name="icon" />
          </slot>
          <div class="w-popconfirm__text">
            <div class="w-popconfirm__title">{{ title }}</div>
            <div v-if="description" class="w-popconfirm__description">{{ description }}</div>
          </div>
        </div>
        <div class="w-popconfirm__actions">
          <w-button size="small" type="default" @click="onCancel">{{ cancelText }}</w-button>
          <w-button size="small" :type="confirmType" @click="onConfirm">{{ confirmText }}</w-button>
        </div>
      </div>
    </template>
  </w-popover>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import WButton from '../../button'
import WIcon from '../../icon'
import WPopover from '../../popover'
import { popconfirmEmits, popconfirmProps } from './interface'

defineOptions({
  name: 'WPopconfirm'
})

defineProps(popconfirmProps)
const emit = defineEmits(popconfirmEmits)

const visible = ref(false)

const onCancel = () => {
  visible.value = false
  emit('cancel')
}

const onConfirm = () => {
  visible.value = false
  emit('confirm')
}
</script>

<style lang="scss" src="./popconfirm.scss" />
