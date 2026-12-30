import { type MaybeRefOrGetter, computed, onBeforeUnmount, onMounted, ref, toValue } from 'vue'

export interface UseLiquidLightOptions {
  /** Whether pointer dynamic lighting is enabled */
  enabled?: MaybeRefOrGetter<boolean>
  /** Resting horizontal light origin (%) */
  defaultX?: number
  /** Resting vertical light origin (%) */
  defaultY?: number
}

/**
 * Tracks pointer coordinates over a target element and exposes CSS custom properties
 * (`--w-glass-light-x`, `--w-glass-light-y`) for dynamic Liquid Glass specular highlights.
 */
export function useLiquidLight(
  targetRef: MaybeRefOrGetter<HTMLElement | null | undefined>,
  options: UseLiquidLightOptions = {}
) {
  const { enabled = true, defaultX = 12, defaultY = 0 } = options
  const lightX = ref(defaultX)
  const lightY = ref(defaultY)
  const isActive = ref(false)

  let rafId = 0
  let pendingX = defaultX
  let pendingY = defaultY

  const isReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const applyVars = (el: HTMLElement | null | undefined, x: number, y: number) => {
    if (!el) return
    el.style.setProperty('--w-glass-light-x', `${x.toFixed(2)}%`)
    el.style.setProperty('--w-glass-light-y', `${y.toFixed(2)}%`)
  }

  const flush = () => {
    rafId = 0
    lightX.value = pendingX
    lightY.value = pendingY
    applyVars(toValue(targetRef), pendingX, pendingY)
  }

  const onPointerMove = (e: PointerEvent) => {
    if (!toValue(enabled) || isReducedMotion()) return
    const el = toValue(targetRef)
    if (!el) return
    const rect = el.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return

    pendingX = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100))
    pendingY = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100))
    isActive.value = true

    if (!rafId && typeof requestAnimationFrame !== 'undefined') {
      rafId = requestAnimationFrame(flush)
    } else if (typeof requestAnimationFrame === 'undefined') {
      flush()
    }
  }

  const onPointerLeave = () => {
    isActive.value = false
    pendingX = defaultX
    pendingY = defaultY
    if (rafId && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
    lightX.value = defaultX
    lightY.value = defaultY
    applyVars(toValue(targetRef), defaultX, defaultY)
  }

  onMounted(() => {
    const el = toValue(targetRef)
    if (!el || typeof window === 'undefined') return
    el.addEventListener('pointermove', onPointerMove, { passive: true })
    el.addEventListener('pointerleave', onPointerLeave, { passive: true })
  })

  onBeforeUnmount(() => {
    if (rafId && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
    const el = toValue(targetRef)
    if (!el) return
    el.removeEventListener('pointermove', onPointerMove)
    el.removeEventListener('pointerleave', onPointerLeave)
  })

  const lightStyle = computed<Record<string, string>>(() => ({
    '--w-glass-light-x': `${lightX.value.toFixed(2)}%`,
    '--w-glass-light-y': `${lightY.value.toFixed(2)}%`
  }))

  return {
    lightX,
    lightY,
    isActive,
    lightStyle
  }
}
