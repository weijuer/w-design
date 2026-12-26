<template>
  <div class="wm-image" :class="{ 'is-round': round }" :style="wrapStyle">
    <img
      v-if="src && !hasError"
      class="wm-image__img"
      :src="src"
      :alt="alt"
      :loading="lazyLoad ? 'lazy' : undefined"
      :style="{ objectFit: fit }"
      @error="hasError = true"
    />
    <div v-else class="wm-image__error">
      <slot name="error">加载失败</slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { wmImageProps } from './interface'

defineOptions({ name: 'WmImage' })
const props = defineProps(wmImageProps)
const hasError = ref(false)

const toUnit = (val?: number | string) =>
  val === undefined ? undefined : typeof val === 'number' ? `${val}px` : val

const wrapStyle = computed(() => ({
  width: toUnit(props.width),
  height: toUnit(props.height),
  borderRadius: props.round ? '50%' : toUnit(props.radius)
}))
</script>

<style lang="scss" src="./image.scss" />
