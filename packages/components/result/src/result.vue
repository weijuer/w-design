<template>
  <div class="w-result" :class="[`w-result--${status}`]" role="status">
    <div class="w-result__icon">
      <slot name="icon">
        <w-icon v-if="iconName" :name="iconName" />
        <span v-else class="w-result__code">{{ status }}</span>
      </slot>
    </div>
    <div v-if="title || $slots.title" class="w-result__title">
      <slot name="title">{{ title }}</slot>
    </div>
    <div v-if="subTitle || $slots.subTitle" class="w-result__subtitle">
      <slot name="subTitle">{{ subTitle }}</slot>
    </div>
    <div v-if="$slots.extra" class="w-result__extra">
      <slot name="extra"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import WIcon from '../../icon'
import { resultProps } from './interface'

defineOptions({
  name: 'WResult'
})

const props = defineProps(resultProps)

const iconName = computed(() => {
  switch (props.status) {
    case 'success':
      return 'check-outlined'
    case 'warning':
    case 'error':
      return 'exclamation-outlined'
    case 'info':
      return 'info-outlined'
    default:
      return ''
  }
})
</script>

<style lang="scss" src="./result.scss" />
