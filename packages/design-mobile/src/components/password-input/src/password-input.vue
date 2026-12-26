<template>
  <div class="wm-password-input">
    <ul
      class="wm-password-input__security"
      :class="{ 'has-gutter': gutter > 0 }"
      :style="gutter ? { gap: `${gutter}px` } : undefined"
      @click="emit('focus')"
    >
      <li
        v-for="idx in length"
        :key="idx"
        class="wm-password-input__item"
        :class="{ 'is-focus': focused && idx - 1 === value.length }"
      >
        <i v-if="mask && value[idx - 1]" class="wm-password-input__dot" />
        <span v-else-if="value[idx - 1]">{{ value[idx - 1] }}</span>
      </li>
    </ul>
    <div v-if="errorInfo" class="wm-password-input__error">{{ errorInfo }}</div>
    <div v-else-if="info" class="wm-password-input__info">{{ info }}</div>
  </div>
</template>

<script setup lang="ts">
import { wmPasswordInputEmits, wmPasswordInputProps } from './interface'

defineOptions({ name: 'WmPasswordInput' })
defineProps(wmPasswordInputProps)
const emit = defineEmits(wmPasswordInputEmits)
</script>

<style lang="scss" src="./password-input.scss" />
