<script setup lang="ts">
import { ref } from 'vue'
import { WIcon } from '../../icon'
import type { BannerProps } from './interface'

defineOptions({ name: 'WBanner' })

withDefaults(defineProps<BannerProps>(), {
  type: 'primary',
  closable: true,
  sticky: false,
  glass: true
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

const visible = ref(true)

const handleClose = () => {
  visible.value = false
  emit('close')
}
</script>

<template>
  <div
    v-if="visible"
    class="w-banner"
    :class="[`w-banner--${type}`, { 'is-sticky': sticky, 'is-glass': glass, 'is-solid': !glass }]"
    role="region"
  >
    <div class="w-banner__content">
      <WIcon v-if="icon" :name="icon" class="w-banner__icon" />
      <div class="w-banner__text">
        <strong v-if="title" class="w-banner__title">{{ title }}</strong>
        <span v-if="description || $slots.default" class="w-banner__desc">
          <slot>{{ description }}</slot>
        </span>
      </div>
    </div>
    <div class="w-banner__actions">
      <slot name="action" />
      <button
        v-if="closable"
        type="button"
        class="w-banner__close"
        aria-label="关闭横幅"
        @click="handleClose"
      >
        <WIcon name="close-outlined" />
      </button>
    </div>
  </div>
</template>

<style lang="scss" src="./banner.scss" />
