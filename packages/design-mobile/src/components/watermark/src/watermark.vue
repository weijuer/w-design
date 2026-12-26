<template>
  <div class="wm-watermark" :class="{ 'is-full': fullPage }" :style="{ opacity }">
    <div class="wm-watermark__grid">
      <span v-for="i in 12" :key="i" class="wm-watermark__item">{{ content }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { wmWatermarkProps } from './interface'

defineOptions({ name: 'WmWatermark' })
defineProps(wmWatermarkProps)
</script>

<style lang="scss" src="./watermark.scss" />
