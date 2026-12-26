<template>
  <div class="wm-search" :class="{ 'is-glass': glass }">
    <div class="wm-search__content" :class="`is-${shape}`">
      <wm-icon name="search" class="wm-search__icon" />
      <input
        class="wm-search__input"
        type="search"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @keydown.enter="emit('search', modelValue)"
      />
      <button
        v-if="clearable && modelValue"
        type="button"
        class="wm-search__clear"
        aria-label="清除搜索"
        @click="onClear"
      >
        <wm-icon name="close-outlined" />
      </button>
    </div>
    <button v-if="showAction" type="button" class="wm-search__action" @click="emit('cancel')">
      <slot name="action">{{ actionText }}</slot>
    </button>
  </div>
</template>

<script setup lang="ts">
import WmIcon from '../../icon'
import { wmSearchEmits, wmSearchProps } from './interface'

defineOptions({ name: 'WmSearch' })
defineProps(wmSearchProps)
const emit = defineEmits(wmSearchEmits)

const onClear = () => {
  emit('update:modelValue', '')
  emit('clear')
}
</script>

<style lang="scss" src="./search.scss" />
