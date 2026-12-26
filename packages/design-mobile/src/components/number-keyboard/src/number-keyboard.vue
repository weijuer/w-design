<template>
  <Transition name="wm-popup-bottom">
    <div
      v-show="show"
      class="wm-number-keyboard"
      :class="{ 'is-safe-bottom': safeAreaInsetBottom, 'is-glass': glass }"
    >
      <div v-if="title || closeButtonText" class="wm-number-keyboard__header">
        <span class="wm-number-keyboard__title">{{ title }}</span>
        <button type="button" class="wm-number-keyboard__close" @click="onClose">
          {{ closeButtonText }}
        </button>
      </div>
      <div class="wm-number-keyboard__body">
        <button
          v-for="k in keys"
          :key="k.text"
          type="button"
          class="wm-number-keyboard__key"
          :class="{ 'is-gray': k.type === 'extra' || k.type === 'delete' }"
          @click="onPress(k)"
        >
          {{ k.text }}
        </button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { wmNumberKeyboardEmits, wmNumberKeyboardProps } from './interface'

defineOptions({ name: 'WmNumberKeyboard' })
const props = defineProps(wmNumberKeyboardProps)
const emit = defineEmits(wmNumberKeyboardEmits)

const keys = computed(() => [
  { text: '1', type: 'num' },
  { text: '2', type: 'num' },
  { text: '3', type: 'num' },
  { text: '4', type: 'num' },
  { text: '5', type: 'num' },
  { text: '6', type: 'num' },
  { text: '7', type: 'num' },
  { text: '8', type: 'num' },
  { text: '9', type: 'num' },
  { text: props.extraKey || '', type: 'extra' },
  { text: '0', type: 'num' },
  { text: '⌫', type: 'delete' }
])

const onPress = (k: { text: string; type: string }) => {
  if (k.type === 'delete') emit('delete')
  else if (k.text) emit('input', k.text)
}

const onClose = () => {
  emit('update:show', false)
  emit('close')
}
</script>

<style lang="scss" src="./number-keyboard.scss" />
