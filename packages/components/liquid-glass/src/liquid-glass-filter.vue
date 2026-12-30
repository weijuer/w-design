<template>
  <svg class="w-liquid-glass-filter" aria-hidden="true" width="0" height="0" focusable="false">
    <defs>
      <filter
        :id="id"
        x="-10%"
        y="-10%"
        width="120%"
        height="120%"
        color-interpolation-filters="sRGB"
      >
        <feTurbulence
          type="fractalNoise"
          :baseFrequency="`${frequency} ${frequency}`"
          numOctaves="2"
          seed="2"
          result="noise"
        />
        <feGaussianBlur in="noise" :stdDeviation="blur" result="softNoise" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="softNoise"
          :scale="scale"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  </svg>
</template>

<script setup lang="ts">
import { liquidGlassFilterProps } from './interface'

defineOptions({
  name: 'WLiquidGlassFilter'
})

defineProps(liquidGlassFilterProps)
</script>

<style scoped>
.w-liquid-glass-filter {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
}
</style>
