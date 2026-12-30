<template>
  <div class="w-input-number" :class="[inputNumberClass, { 'is-glass': glass }]">
    <input class="w-input-number__input" v-bind="inputNumberAttrs" />
    <template v-if="splitted">
      <button
        type="button"
        aria-label="减少"
        class="w-input-number__btn w-input-number__btn-minus is-round"
        :disabled="isDecreaseBtnDisabled"
        @click="onDecrease"
        @mouseup="onMouseup"
        @mousedown="onMousedown"
      >
        <w-icon name="minus" />
      </button>
      <button
        type="button"
        aria-label="增加"
        class="w-input-number__btn w-input-number__btn-plus is-round"
        :disabled="isIncreaseBtnDisabled"
        @click="onIncrease"
        @mouseup="onMouseup"
        @mousedown="onMousedown"
      >
        <w-icon name="plus" />
      </button>
    </template>
    <div v-if="controls && !splitted" class="w-input-number__btns">
      <button
        type="button"
        aria-label="增加"
        class="w-input-number__btn"
        :disabled="isIncreaseBtnDisabled"
        @click="onIncrease"
        @mouseup="onMouseup"
        @mousedown="onMousedown"
      >
        <w-icon name="arrow-up" />
      </button>
      <button
        type="button"
        aria-label="减少"
        class="w-input-number__btn"
        :disabled="isDecreaseBtnDisabled"
        @click="onDecrease"
        @mouseup="onMouseup"
        @mousedown="onMousedown"
      >
        <w-icon name="arrow-down" />
      </button>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'WInputNumber',
  inheritAttrs: false
}
</script>

<script setup lang="ts">
import WIcon from '../../icon'
import { inputNumberEmits, inputNumberProps } from './interface'
import { useInputNumber } from './useInputNumber'

const props = defineProps(inputNumberProps)
const emit = defineEmits(inputNumberEmits)

const {
  inputNumberClass,
  inputNumberAttrs,
  isIncreaseBtnDisabled,
  isDecreaseBtnDisabled,
  onIncrease,
  onDecrease,
  onMousedown,
  onMouseup
} = useInputNumber(props, emit)
</script>

<style src="./input-number.scss" lang="scss"></style>
