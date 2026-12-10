<template>
  <div
    v-if="loading"
    class="w-skeleton"
    :class="{ 'is-animated': animated }"
    aria-busy="true"
    aria-live="polite"
  >
    <slot name="template">
      <div v-if="avatar" class="w-skeleton__avatar"></div>
      <div class="w-skeleton__content">
        <div v-if="title" class="w-skeleton__item w-skeleton__title"></div>
        <div
          v-for="idx in rows"
          :key="idx"
          class="w-skeleton__item w-skeleton__paragraph"
          :class="{ 'is-last': idx === rows }"
        ></div>
      </div>
    </slot>
  </div>
  <slot v-else></slot>
</template>

<script setup lang="ts">
import { skeletonProps } from './interface'

defineOptions({
  name: 'WSkeleton'
})

defineProps(skeletonProps)
</script>

<style lang="scss" src="./skeleton.scss" />
