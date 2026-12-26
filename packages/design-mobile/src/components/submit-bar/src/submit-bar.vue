<template>
  <div class="wm-submit-bar" :class="{ 'is-safe-bottom': safeAreaInsetBottom, 'is-glass': glass }">
    <div v-if="tip || $slots.tip" class="wm-submit-bar__tip">
      <slot name="tip">{{ tip }}</slot>
    </div>
    <div class="wm-submit-bar__bar">
      <slot></slot>
      <div class="wm-submit-bar__text">
        <span>{{ label }}</span>
        <span class="wm-submit-bar__price">
          <span class="wm-submit-bar__currency">{{ currency }}</span>
          <span class="wm-submit-bar__integer">{{ integerPart }}</span>
          <span class="wm-submit-bar__decimal">.{{ decimalPart }}</span>
        </span>
      </div>
      <wm-button
        type="danger"
        round
        class="wm-submit-bar__button"
        :loading="loading"
        :disabled="disabled"
        @click="emit('submit')"
      >
        {{ buttonText }}
      </wm-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import WmButton from '../../button'
import { wmSubmitBarEmits, wmSubmitBarProps } from './interface'

defineOptions({ name: 'WmSubmitBar' })
const props = defineProps(wmSubmitBarProps)
const emit = defineEmits(wmSubmitBarEmits)

const formatted = computed(() => (props.price / 100).toFixed(2).split('.'))
const integerPart = computed(() => formatted.value[0] ?? '0')
const decimalPart = computed(() => formatted.value[1] ?? '00')
</script>

<style lang="scss" src="./submit-bar.scss" />
