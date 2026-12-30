<template>
  <div class="wm-signature" :class="{ 'is-glass': glass }">
    <div class="wm-signature__canvas-wrap" :style="{ height: resolvedHeight }">
      <canvas
        ref="canvasRef"
        class="wm-signature__canvas"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
      />
      <span v-if="!hasDrawn && placeholder" class="wm-signature__placeholder" aria-hidden="true">
        {{ placeholder }}
      </span>
    </div>
    <div class="wm-signature__footer">
      <button type="button" class="wm-signature__btn wm-signature__btn--clear" @click="clear">
        {{ clearText }}
      </button>
      <button type="button" class="wm-signature__btn wm-signature__btn--confirm" @click="submit">
        {{ confirmText }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { wmSignatureEmits, wmSignatureProps } from './interface'

defineOptions({ name: 'WmSignature' })

const props = defineProps(wmSignatureProps)
const emit = defineEmits(wmSignatureEmits)

const canvasRef = ref<HTMLCanvasElement | null>(null)
const hasDrawn = ref(false)
let drawing = false
let ctx: CanvasRenderingContext2D | null = null

const resolvedHeight = computed(() =>
  typeof props.height === 'number' ? `${props.height}px` : props.height
)

const resolvePenColor = () => {
  if (props.penColor) return props.penColor
  if (typeof window !== 'undefined' && canvasRef.value) {
    return getComputedStyle(canvasRef.value).color || '#0f172a'
  }
  return '#0f172a'
}

const initCanvas = () => {
  const canvas = canvasRef.value
  if (!canvas || typeof window === 'undefined') return
  const rect = canvas.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.max(1, Math.floor(rect.width * dpr))
  canvas.height = Math.max(1, Math.floor(rect.height * dpr))
  ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.scale(dpr, dpr)
  if (props.backgroundColor) {
    ctx.fillStyle = props.backgroundColor
    ctx.fillRect(0, 0, rect.width, rect.height)
  }
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
}

const getCoords = (e: PointerEvent) => {
  const rect = canvasRef.value!.getBoundingClientRect()
  return { x: e.clientX - rect.left, y: e.clientY - rect.top }
}

const onPointerDown = (e: PointerEvent) => {
  if (!ctx || !canvasRef.value) return
  canvasRef.value.setPointerCapture?.(e.pointerId)
  drawing = true
  hasDrawn.value = true
  const { x, y } = getCoords(e)
  ctx.strokeStyle = resolvePenColor()
  ctx.lineWidth = props.lineWidth
  ctx.beginPath()
  ctx.moveTo(x, y)
  emit('start')
}

const onPointerMove = (e: PointerEvent) => {
  if (!drawing || !ctx) return
  const { x, y } = getCoords(e)
  ctx.lineTo(x, y)
  ctx.stroke()
  emit('signing')
}

const onPointerUp = () => {
  if (!drawing) return
  drawing = false
  ctx?.closePath()
  emit('end')
}

const clear = () => {
  hasDrawn.value = false
  if (!ctx || !canvasRef.value) return
  const rect = canvasRef.value.getBoundingClientRect()
  ctx.clearRect(0, 0, rect.width, rect.height)
  if (props.backgroundColor) {
    ctx.fillStyle = props.backgroundColor
    ctx.fillRect(0, 0, rect.width, rect.height)
  }
  emit('clear')
}

const submit = () => {
  const canvas = canvasRef.value
  if (!canvas || !hasDrawn.value) {
    emit('submit', { image: '', canvas })
    return
  }
  const mime = props.type === 'jpg' ? 'image/jpeg' : `image/${props.type}`
  emit('submit', { image: canvas.toDataURL(mime), canvas })
}

onMounted(() => {
  initCanvas()
  if (typeof window !== 'undefined') {
    window.addEventListener('resize', initCanvas)
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', initCanvas)
  }
})

defineExpose({ clear, submit })
</script>

<style lang="scss" src="./signature.scss" />
