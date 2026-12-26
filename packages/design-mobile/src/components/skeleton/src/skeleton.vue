<template>
  <div v-if="loading" class="wm-skeleton" :class="{ 'is-animated': animate }" aria-busy="true">
    <div v-if="avatar" class="wm-skeleton__avatar" :class="{ 'is-round': round }" />
    <div class="wm-skeleton__content">
      <div v-if="title" class="wm-skeleton__title" />
      <div
        v-for="i in row"
        :key="i"
        class="wm-skeleton__row"
        :style="i === row ? { width: '60%' } : undefined"
      />
    </div>
  </div>
  <slot v-else></slot>
</template>

<script setup lang="ts">
import { wmSkeletonProps } from './interface'

defineOptions({ name: 'WmSkeleton' })
defineProps(wmSkeletonProps)
</script>

<style lang="scss" src="./skeleton.scss" />
