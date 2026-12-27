<template>
  <div class="w-textarea" :class="{ 'is-glass': glass, 'is-invalid': invalid }">
    <textarea
      class="w-textarea__textarea"
      :aria-invalid="invalid || undefined"
      v-bind="textareaAttrs"
    ></textarea>
    <label v-if="label" class="float-label">{{ label }}</label>
    <button
      v-if="clearable"
      type="button"
      aria-label="清空内容"
      :class="['w-textarea__btn', { active: isClearBtn }]"
      @click="onClear"
    >
      <w-icon name="delete-filled" />
    </button>
    <div v-if="errorMessage || characterCount" class="w-textarea__footer">
      <span v-if="errorMessage" class="w-textarea__error" role="alert">{{ errorMessage }}</span>
      <span v-if="characterCount" class="w-textarea__helper" aria-live="polite" aria-atomic="true">
        {{ characterCount }}
      </span>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'WTextarea',
  inheritAttrs: false
}
</script>

<script setup lang="ts">
import WIcon from '../../icon'

import { textareaEmits, textareaProps } from './interface'
import { useTextarea } from './useTextarea'

const props = defineProps(textareaProps)
const emit = defineEmits(textareaEmits)

const { textareaAttrs, isClearBtn, characterCount, onClear } = useTextarea(props, emit)
</script>

<style src="./textarea.scss" lang="scss"></style>
