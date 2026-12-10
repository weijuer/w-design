import { type Ref, computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

/**
 * Shared SSR-safe floating popup helper with ShadowRoot-aware Teleport target,
 * viewport positioning, click-outside dismissal, and Escape key handling.
 */
export function useFloatingPopup(
  triggerRef: Ref<HTMLElement | null>,
  panelRef: Ref<HTMLElement | null>,
  isOpen: Ref<boolean>,
  options: { minWidth?: number; offset?: number } = {}
) {
  const minPanelWidth = options.minWidth ?? 220
  const offset = options.offset ?? 6
  const pos = ref({ top: 0, left: 0, width: minPanelWidth })

  const teleportTarget = computed<string | ShadowRoot>(() => {
    if (typeof document === 'undefined') return 'body'
    const root = triggerRef.value?.getRootNode?.()
    if (root && typeof ShadowRoot !== 'undefined' && root instanceof ShadowRoot) {
      return root
    }
    return 'body'
  })

  const panelStyle = computed(() => ({
    top: `${pos.value.top}px`,
    left: `${pos.value.left}px`,
    minWidth: `${pos.value.width}px`
  }))

  const updatePosition = () => {
    if (!triggerRef.value || typeof window === 'undefined') return
    const rect = triggerRef.value.getBoundingClientRect()
    const maxLeft = Math.max(12, window.innerWidth - Math.max(rect.width, minPanelWidth) - 12)
    pos.value = {
      top: rect.bottom + offset,
      left: Math.min(Math.max(12, rect.left), maxLeft),
      width: Math.max(rect.width, minPanelWidth)
    }
  }

  const onDocClick = (e: MouseEvent) => {
    if (!isOpen.value) return
    const path = e.composedPath?.() ?? []
    const inTrigger =
      triggerRef.value &&
      (path.includes(triggerRef.value) || triggerRef.value.contains(e.target as Node))
    const inPanel =
      panelRef.value && (path.includes(panelRef.value) || panelRef.value.contains(e.target as Node))
    if (!inTrigger && !inPanel) {
      isOpen.value = false
    }
  }

  const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && isOpen.value) {
      isOpen.value = false
    }
  }

  watch(isOpen, async val => {
    if (typeof window === 'undefined') return
    if (val) {
      await nextTick()
      updatePosition()
      window.addEventListener('scroll', updatePosition, true)
      window.addEventListener('resize', updatePosition)
      document.addEventListener('click', onDocClick, true)
      window.addEventListener('keydown', onKeydown)
    } else {
      window.removeEventListener('scroll', updatePosition, true)
      window.removeEventListener('resize', updatePosition)
      document.removeEventListener('click', onDocClick, true)
      window.removeEventListener('keydown', onKeydown)
    }
  })

  onBeforeUnmount(() => {
    if (typeof window === 'undefined') return
    window.removeEventListener('scroll', updatePosition, true)
    window.removeEventListener('resize', updatePosition)
    document.removeEventListener('click', onDocClick, true)
    window.removeEventListener('keydown', onKeydown)
  })

  return { teleportTarget, panelStyle, updatePosition }
}
