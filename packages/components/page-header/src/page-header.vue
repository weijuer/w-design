<script setup lang="ts">
import { WIcon } from '../../icon'
import type { PageHeaderProps } from './interface'

defineOptions({ name: 'WPageHeader' })

withDefaults(defineProps<PageHeaderProps>(), {
  showBack: false,
  backAriaLabel: '返回上一页'
})

const emit = defineEmits<{
  (e: 'back'): void
}>()
</script>

<template>
  <header class="w-page-header">
    <div class="w-page-header__main">
      <button
        v-if="showBack"
        type="button"
        class="w-page-header__back"
        :aria-label="backAriaLabel"
        @click="emit('back')"
      >
        <WIcon name="arrow-left" />
      </button>

      <div class="w-page-header__content">
        <div class="w-page-header__title-row">
          <h1 class="w-page-header__title">{{ title }}</h1>
          <div v-if="$slots.tags" class="w-page-header__tags">
            <slot name="tags" />
          </div>
        </div>
        <p v-if="subtitle || $slots.subtitle" class="w-page-header__subtitle">
          <slot name="subtitle">{{ subtitle }}</slot>
        </p>
      </div>
    </div>

    <div v-if="$slots.extra" class="w-page-header__extra">
      <slot name="extra" />
    </div>
  </header>
</template>

<style lang="scss" src="./page-header.scss" />
