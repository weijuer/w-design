<template>
  <div class="w-watermark">
    <slot></slot>
    <div class="w-watermark__overlay" aria-hidden="true" :style="overlayStyle" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { watermarkProps } from './interface'

defineOptions({
  name: 'WWatermark'
})

const props = defineProps(watermarkProps)
const dataUrl = ref('')

const drawWatermark = () => {
  if (typeof document === 'undefined') return
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const lines = Array.isArray(props.content) ? props.content : [props.content]
  const [gapX, gapY] = props.gap
  const w = Math.max(120, gapX + 100)
  const h = Math.max(100, gapY + lines.length * (props.fontSize + 8))

  canvas.width = w
  canvas.height = h

  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.rotate((props.rotate * Math.PI) / 180)
  ctx.font = `${props.fontSize}px sans-serif`
  ctx.fillStyle = props.color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  lines.forEach((line, idx) => {
    const offset = (idx - (lines.length - 1) / 2) * (props.fontSize + 6)
    ctx.fillText(line, 0, offset)
  })
  ctx.restore()

  dataUrl.value = canvas.toDataURL()
}

const overlayStyle = computed(() => ({
  zIndex: props.zIndex,
  backgroundImage: dataUrl.value ? `url(${dataUrl.value})` : undefined
}))

onMounted(drawWatermark)
watch(() => [props.content, props.fontSize, props.color, props.rotate, props.gap], drawWatermark)
</script>

<style lang="scss" src="./watermark.scss" />
