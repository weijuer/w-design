<template>
  <a
    class="w-link"
    :class="[`w-link--${type}`, `w-link--underline-${underline}`, { 'is-disabled': disabled }]"
    :href="disabled ? undefined : href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :aria-disabled="disabled || undefined"
    :tabindex="disabled ? -1 : undefined"
    @click="onClick"
  >
    <slot></slot>
    <svg
      v-if="external || showAnchorIcon"
      class="w-link__icon"
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <path d="M6 3.5h6.5V10M12.5 3.5L5.5 10.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </a>
</template>

<script setup lang="ts">
import { linkEmits, linkProps } from './interface'

defineOptions({
  name: 'WLink'
})

const props = defineProps(linkProps)
const emit = defineEmits(linkEmits)

const onClick = (e: MouseEvent) => {
  if (props.disabled) {
    e.preventDefault()
    return
  }
  emit('click', e)
}
</script>

<style lang="scss" src="./link.scss" />
