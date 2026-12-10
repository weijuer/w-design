<template>
  <section class="w-descriptions" :class="[`w-descriptions--${size}`, { 'is-bordered': border }]">
    <header v-if="title || extra || $slots.title || $slots.extra" class="w-descriptions__header">
      <div class="w-descriptions__title">
        <slot name="title">{{ title }}</slot>
      </div>
      <div v-if="extra || $slots.extra" class="w-descriptions__extra">
        <slot name="extra">{{ extra }}</slot>
      </div>
    </header>
    <div
      class="w-descriptions__grid"
      :style="{ gridTemplateColumns: `repeat(${column}, minmax(0, 1fr))` }"
    >
      <slot></slot>
    </div>
  </section>
</template>

<script setup lang="ts">
import { descriptionsProps } from './interface'

defineOptions({
  name: 'WDescriptions'
})

defineProps(descriptionsProps)
</script>

<style lang="scss" src="./descriptions.scss" />
