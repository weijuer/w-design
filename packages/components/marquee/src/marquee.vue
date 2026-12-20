<script setup lang="ts">
import { computed } from 'vue'
import type { MarqueeProps } from './interface'

defineOptions({ name: 'WMarquee' })

const props = withDefaults(defineProps<MarqueeProps>(), {
  duration: 28,
  pauseOnHover: true,
  reverse: false,
  gap: '16px',
  fadeEdges: true
})

const marqueeStyle = computed(() => ({
  '--w-marquee-duration': `${props.duration}s`,
  '--w-marquee-gap': props.gap
}))
</script>

<template>
  <div
    class="w-marquee"
    :class="{
      'is-pause-hover': pauseOnHover,
      'is-reverse': reverse,
      'has-fade': fadeEdges
    }"
    :style="marqueeStyle"
  >
    <div class="w-marquee__track">
      <div class="w-marquee__group">
        <slot />
      </div>
      <div class="w-marquee__group" aria-hidden="true">
        <slot />
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="./marquee.scss" />
