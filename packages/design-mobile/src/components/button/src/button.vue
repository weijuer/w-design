<template>
  <button
    :type="nativeType"
    class="wm-button"
    :class="[
      `wm-button--${type}`,
      `wm-button--${size}`,
      {
        'is-plain': plain,
        'is-hairline': hairline,
        'is-round': round,
        'is-square': square,
        'is-block': block,
        'is-disabled': disabled,
        'is-loading': loading,
        'is-glass': glass
      }
    ]"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    @click="onClick"
  >
    <span v-if="loading" class="wm-button__spinner" aria-hidden="true" />
    <wm-icon v-else-if="icon" :name="icon" class="wm-button__icon" />
    <span class="wm-button__text">
      <template v-if="loading && loadingText">{{ loadingText }}</template>
      <slot v-else></slot>
    </span>
  </button>
</template>

<script setup lang="ts">
import WmIcon from '../../icon'
import { wmButtonEmits, wmButtonProps } from './interface'

defineOptions({ name: 'WmButton' })

const props = defineProps(wmButtonProps)
const emit = defineEmits(wmButtonEmits)

const onClick = (evt: MouseEvent) => {
  if (props.disabled || props.loading) return
  emit('click', evt)
}
</script>

<style lang="scss" src="./button.scss" />
