<template>
  <component
    :is="tag"
    ref="surfaceRef"
    class="w-liquid-glass"
    :class="[
      `w-liquid-glass--${mode}`,
      {
        'is-elevated': elevated,
        'is-interactive': interactive,
        'is-glass-refraction': mode === 'refraction'
      }
    ]"
    :data-glass-refraction="mode === 'refraction' ? 'true' : undefined"
    :style="surfaceStyle"
  >
    <WLiquidGlassFilter v-if="mode === 'refraction'" :id="filterId" :scale="refractionScale" />
    <canvas
      v-if="mode === 'webgl' && webglReady"
      ref="canvasRef"
      class="w-liquid-glass__canvas"
      aria-hidden="true"
    />
    <div class="w-liquid-glass__content">
      <slot></slot>
    </div>
  </component>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useLiquidLight } from '@w-design/hooks'
import { useId } from '../../_utils'
import WLiquidGlassFilter from './liquid-glass-filter.vue'
import { liquidGlassSurfaceProps } from './interface'

defineOptions({
  name: 'WLiquidGlassSurface'
})

const props = defineProps(liquidGlassSurfaceProps)

const surfaceRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const webglReady = ref(false)
const uid = useId()
const filterId = computed(() => `w-liquid-glass-refraction-${uid}`)

const { lightX, lightY, lightStyle } = useLiquidLight(() => surfaceRef.value, {
  enabled: () => props.interactive
})

const resolvedRadius = computed(() =>
  typeof props.radius === 'number' ? `${props.radius}px` : props.radius
)

const surfaceStyle = computed<Record<string, string>>(() => ({
  '--w-liquid-glass-radius': resolvedRadius.value,
  ...(props.mode === 'refraction'
    ? { '--w-glass-refraction-filter': `url(#${filterId.value})` }
    : {}),
  ...(props.interactive ? lightStyle.value : {})
}))

let gl: WebGLRenderingContext | null = null
let program: WebGLProgram | null = null
let rafId = 0

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`

const FRAG_SRC = `
precision mediump float;
varying vec2 v_uv;
uniform vec2 u_res;
uniform vec2 u_light;
uniform float u_dispersion;
uniform float u_time;

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

void main() {
  vec2 uv = v_uv;
  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
  vec2 p = (uv - 0.5) * aspect;
  vec2 halfSize = vec2(0.5 * aspect.x, 0.5);
  float d = sdRoundBox(p, halfSize, 0.12);
  float edge = smoothstep(-0.08, 0.0, d);

  vec2 lpos = vec2(u_light.x, 1.0 - u_light.y);
  float distLight = length((uv - lpos) * aspect);
  float specular = exp(-distLight * 3.2) * 0.34;
  float fresnel = pow(edge, 2.0) * 0.42;

  float wave = sin(uv.x * 8.0 + u_time * 0.8) * cos(uv.y * 6.0 - u_time * 0.6) * 0.03;
  vec3 tint = vec3(0.96, 0.98, 1.0);
  vec3 disp = vec3(
    edge * u_dispersion * 8.0,
    edge * u_dispersion * 3.0,
    edge * u_dispersion * 12.0
  );
  vec3 col = tint * (0.08 + specular + fresnel + wave) + disp;
  float alpha = clamp(0.16 + specular * 0.75 + fresnel * 0.85, 0.0, 0.65);
  gl_FragColor = vec4(col, alpha);
}
`

const stopWebGL = () => {
  if (rafId && typeof cancelAnimationFrame !== 'undefined') {
    cancelAnimationFrame(rafId)
    rafId = 0
  }
  if (gl && program) {
    gl.deleteProgram(program)
  }
  gl = null
  program = null
}

const initWebGL = () => {
  if (typeof window === 'undefined' || props.mode !== 'webgl') return
  const reducedTransparency =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-transparency: reduce)').matches
  if (reducedTransparency) return

  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('webgl', { alpha: true, antialias: true })
  if (!ctx) return
  gl = ctx

  const compile = (type: number, src: string) => {
    const shader = ctx.createShader(type)
    if (!shader) return null
    ctx.shaderSource(shader, src)
    ctx.compileShader(shader)
    if (!ctx.getShaderParameter(shader, ctx.COMPILE_STATUS)) {
      ctx.deleteShader(shader)
      return null
    }
    return shader
  }

  const vs = compile(ctx.VERTEX_SHADER, VERT_SRC)
  const fs = compile(ctx.FRAGMENT_SHADER, FRAG_SRC)
  if (!vs || !fs) return

  const prog = ctx.createProgram()
  if (!prog) return
  ctx.attachShader(prog, vs)
  ctx.attachShader(prog, fs)
  ctx.linkProgram(prog)
  ctx.deleteShader(vs)
  ctx.deleteShader(fs)
  if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) {
    ctx.deleteProgram(prog)
    return
  }
  program = prog

  const buf = ctx.createBuffer()
  ctx.bindBuffer(ctx.ARRAY_BUFFER, buf)
  ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW)

  const aPos = ctx.getAttribLocation(prog, 'a_pos')
  ctx.enableVertexAttribArray(aPos)
  ctx.vertexAttribPointer(aPos, 2, ctx.FLOAT, false, 0, 0)

  const uRes = ctx.getUniformLocation(prog, 'u_res')
  const uLight = ctx.getUniformLocation(prog, 'u_light')
  const uDisp = ctx.getUniformLocation(prog, 'u_dispersion')
  const uTime = ctx.getUniformLocation(prog, 'u_time')

  const start = performance.now()
  const render = (now: number) => {
    if (!gl || !program || !canvasRef.value) return
    const rect = canvasRef.value.getBoundingClientRect()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.max(1, Math.floor(rect.width * dpr))
    const h = Math.max(1, Math.floor(rect.height * dpr))
    if (canvasRef.value.width !== w || canvasRef.value.height !== h) {
      canvasRef.value.width = w
      canvasRef.value.height = h
      gl.viewport(0, 0, w, h)
    }
    gl.useProgram(program)
    gl.uniform2f(uRes, w, h)
    gl.uniform2f(uLight, lightX.value / 100, lightY.value / 100)
    gl.uniform1f(uDisp, props.dispersion)
    gl.uniform1f(uTime, (now - start) / 1000)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    rafId = requestAnimationFrame(render)
  }

  rafId = requestAnimationFrame(render)
}

onMounted(() => {
  if (props.mode === 'webgl' && typeof document !== 'undefined') {
    const testCanvas = document.createElement('canvas')
    if (testCanvas.getContext('webgl')) {
      webglReady.value = true
      requestAnimationFrame(initWebGL)
    }
  }
})

watch(
  () => props.mode,
  next => {
    stopWebGL()
    if (next === 'webgl' && typeof document !== 'undefined') {
      const testCanvas = document.createElement('canvas')
      if (testCanvas.getContext('webgl')) {
        webglReady.value = true
        requestAnimationFrame(initWebGL)
      }
    } else {
      webglReady.value = false
    }
  }
)

onBeforeUnmount(stopWebGL)
</script>

<style lang="scss" src="./liquid-glass.scss" />
