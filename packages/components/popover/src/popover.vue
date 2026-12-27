<template>
  <span
    ref="triggerRef"
    class="w-popover__trigger"
    :aria-expanded="isOpen"
    @click="onTriggerClick"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
  >
    <slot></slot>
  </span>
  <Teleport to="body">
    <div
      v-if="isOpen && backdrop !== 'transparent'"
      class="w-popover__backdrop"
      :class="`w-popover__backdrop--${backdrop}`"
      @click="setOpen(false)"
    />
    <Transition name="w-popover-fade">
      <div
        v-if="isOpen"
        ref="panelRef"
        class="w-popover"
        :class="[
          `w-popover--${actualPlacement}`,
          `w-popover--color-${color}`,
          `w-popover--radius-${radius}`,
          `w-popover--shadow-${shadow}`,
          { 'is-glass': glass, 'is-arrowed': showArrow }
        ]"
        :style="panelStyle"
        role="dialog"
        @mouseenter="onMouseEnter"
        @mouseleave="onMouseLeave"
      >
        <div v-if="title || $slots.title" class="w-popover__title">
          <slot name="title">{{ title }}</slot>
        </div>
        <div class="w-popover__content">
          <slot name="content">{{ content }}</slot>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { type PopoverPlacement, popoverEmits, popoverProps } from './interface'

defineOptions({
  name: 'WPopover'
})

const props = defineProps(popoverProps)
const emit = defineEmits(popoverEmits)

const triggerRef = ref<HTMLElement>()
const panelRef = ref<HTMLElement>()
const innerVisible = ref(false)
const actualPlacement = ref<PopoverPlacement>(props.placement)
const coords = ref({ top: 0, left: 0 })
const arrowVars = ref<Record<string, string>>({})
let hoverTimer: ReturnType<typeof setTimeout> | undefined

const isControlled = computed(() => props.modelValue !== undefined)
const isOpen = computed(() => (isControlled.value ? Boolean(props.modelValue) : innerVisible.value))

const panelStyle = computed(() => {
  const style: Record<string, string> = {
    top: `${coords.value.top}px`,
    left: `${coords.value.left}px`,
    maxWidth: 'calc(100vw - 16px)',
    ...arrowVars.value
  }
  if (props.width !== undefined) {
    style.width = typeof props.width === 'number' ? `${props.width}px` : props.width
  }
  return style
})

const setOpen = (val: boolean) => {
  if (props.disabled && val) return
  if (!isControlled.value) {
    innerVisible.value = val
  }
  emit('update:modelValue', val)
  if (val) {
    emit('open')
  } else {
    emit('close')
  }
}

const updatePosition = () => {
  if (typeof window === 'undefined' || !triggerRef.value || !panelRef.value) return
  const triggerRect = triggerRef.value.getBoundingClientRect()
  const panelWidth = panelRef.value.offsetWidth || panelRef.value.getBoundingClientRect().width
  const panelHeight = panelRef.value.offsetHeight || panelRef.value.getBoundingClientRect().height
  const gap = props.offset
  let placement = props.placement

  // Flip axis only when the opposite side has more available viewport space
  const isTop = placement.startsWith('top')
  const isBottom = placement.startsWith('bottom')
  const alignedPlacement = placement.endsWith('-start') || placement.endsWith('-end')
  const spaceAbove = triggerRect.top - gap - 8
  const spaceBelow = window.innerHeight - triggerRect.bottom - gap - 8
  const spaceLeft = triggerRect.left - gap - 8
  const spaceRight = window.innerWidth - triggerRect.right - gap - 8

  if (isTop && spaceAbove < panelHeight && spaceBelow > spaceAbove) {
    placement = placement.replace('top', 'bottom') as PopoverPlacement
  } else if (isBottom && spaceBelow < panelHeight && spaceAbove > spaceBelow) {
    placement = placement.replace('bottom', 'top') as PopoverPlacement
  } else if (placement === 'left' && spaceLeft < panelWidth) {
    if (spaceRight > spaceLeft && spaceRight >= panelWidth) {
      placement = 'right'
    } else if (Math.max(spaceBelow, spaceAbove) > Math.max(spaceLeft, spaceRight)) {
      placement = spaceBelow >= spaceAbove ? 'bottom' : 'top'
    } else if (spaceRight > spaceLeft) {
      placement = 'right'
    }
  } else if (placement === 'right' && spaceRight < panelWidth) {
    if (spaceLeft > spaceRight && spaceLeft >= panelWidth) {
      placement = 'left'
    } else if (Math.max(spaceBelow, spaceAbove) > Math.max(spaceLeft, spaceRight)) {
      placement = spaceBelow >= spaceAbove ? 'bottom' : 'top'
    } else if (spaceLeft > spaceRight) {
      placement = 'left'
    }
  }
  actualPlacement.value = placement

  // Constrain popover content height only if it truly exceeds available viewport space
  const contentEl = panelRef.value.querySelector('.w-popover__content') as HTMLElement | null
  if (contentEl) {
    contentEl.style.maxHeight = ''
    if (placement.startsWith('top') && spaceAbove > 80 && spaceAbove < panelHeight) {
      const chromeHeight = panelHeight - contentEl.offsetHeight
      contentEl.style.maxHeight = `${Math.max(120, spaceAbove - chromeHeight)}px`
    } else if (placement.startsWith('bottom') && spaceBelow > 80 && spaceBelow < panelHeight) {
      const chromeHeight = panelHeight - contentEl.offsetHeight
      contentEl.style.maxHeight = `${Math.max(120, spaceBelow - chromeHeight)}px`
    }
  }
  const finalWidth = panelRef.value.offsetWidth || panelWidth
  const finalHeight = panelRef.value.offsetHeight || panelHeight

  let top = 0
  let left = 0
  if (placement.startsWith('top')) {
    top = triggerRect.top - finalHeight - gap
    left = alignedPlacement
      ? placement.endsWith('-end')
        ? triggerRect.right - finalWidth
        : triggerRect.left
      : triggerRect.left + (triggerRect.width - finalWidth) / 2
  } else if (placement.startsWith('bottom')) {
    top = triggerRect.bottom + gap
    left = alignedPlacement
      ? placement.endsWith('-end')
        ? triggerRect.right - finalWidth
        : triggerRect.left
      : triggerRect.left + (triggerRect.width - finalWidth) / 2
  } else if (placement === 'left') {
    top = triggerRect.top + (triggerRect.height - finalHeight) / 2
    left = triggerRect.left - finalWidth - gap
  } else {
    top = triggerRect.top + (triggerRect.height - finalHeight) / 2
    left = triggerRect.right + gap
  }

  const minLeft = 8
  const maxLeft = window.innerWidth - finalWidth - 8
  const minTop = 8
  const maxTop = window.innerHeight - finalHeight - 8
  const clampedTop = Math.min(Math.max(minTop, top), Math.max(minTop, maxTop))
  const clampedLeft = Math.min(Math.max(minLeft, left), Math.max(minLeft, maxLeft))
  coords.value = {
    top: clampedTop,
    left: clampedLeft
  }

  // Keep arrow pointing at trigger center even when panel is clamped to viewport edges
  const triggerCenterX = triggerRect.left + triggerRect.width / 2
  const triggerCenterY = triggerRect.top + triggerRect.height / 2
  const edgePad = 14
  const arrowX = Math.min(
    Math.max(edgePad, triggerCenterX - clampedLeft),
    Math.max(edgePad, finalWidth - edgePad)
  )
  const arrowY = Math.min(
    Math.max(edgePad, triggerCenterY - clampedTop),
    Math.max(edgePad, finalHeight - edgePad)
  )
  const nextVars: Record<string, string> = {
    '--w-arrow-x': `${arrowX}px`,
    '--w-arrow-y': `${arrowY}px`
  }
  if (placement.endsWith('-start')) {
    if (placement.startsWith('top') || placement.startsWith('bottom')) {
      nextVars['--w-arrow-start'] =
        `${Math.min(Math.max(12, triggerCenterX - clampedLeft - 6), Math.max(12, finalWidth - 24))}px`
    } else {
      nextVars['--w-arrow-start'] =
        `${Math.min(Math.max(12, triggerCenterY - clampedTop - 6), Math.max(12, finalHeight - 24))}px`
    }
  } else if (placement.endsWith('-end')) {
    if (placement.startsWith('top') || placement.startsWith('bottom')) {
      nextVars['--w-arrow-end'] =
        `${Math.min(Math.max(12, clampedLeft + finalWidth - triggerCenterX - 6), Math.max(12, finalWidth - 24))}px`
    } else {
      nextVars['--w-arrow-end'] =
        `${Math.min(Math.max(12, clampedTop + finalHeight - triggerCenterY - 6), Math.max(12, finalHeight - 24))}px`
    }
  }
  arrowVars.value = nextVars
}

const onTriggerClick = () => {
  if (props.trigger === 'click') {
    setOpen(!isOpen.value)
  }
}

const onMouseEnter = () => {
  if (props.trigger !== 'hover') return
  clearTimeout(hoverTimer)
  setOpen(true)
}

const onMouseLeave = () => {
  if (props.trigger !== 'hover') return
  hoverTimer = setTimeout(() => setOpen(false), 120)
}

const onFocusIn = () => {
  if (props.trigger === 'focus') setOpen(true)
}

const onFocusOut = () => {
  if (props.trigger === 'focus') setOpen(false)
}

const onDocClick = (e: Event) => {
  if (!isOpen.value) return
  const path = e.composedPath?.() ?? []
  const target = e.target as Node
  if (
    (triggerRef.value && (path.includes(triggerRef.value) || triggerRef.value.contains(target))) ||
    (panelRef.value && (path.includes(panelRef.value) || panelRef.value.contains(target)))
  ) {
    return
  }
  setOpen(false)
}

const onKeydown = (e: KeyboardEvent) => {
  if (isOpen.value && e.key === 'Escape') {
    setOpen(false)
  }
}

watch(isOpen, val => {
  if (val) {
    nextTick(() => {
      if (typeof requestAnimationFrame !== 'undefined') {
        requestAnimationFrame(updatePosition)
      } else {
        updatePosition()
      }
    })
  }
  if (typeof window !== 'undefined') {
    if (val) {
      document.addEventListener('click', onDocClick)
      window.addEventListener('keydown', onKeydown)
      window.addEventListener('resize', updatePosition)
      window.addEventListener('scroll', updatePosition, true)
    } else {
      document.removeEventListener('click', onDocClick)
      window.removeEventListener('keydown', onKeydown)
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
    }
  }
})

onBeforeUnmount(() => {
  clearTimeout(hoverTimer)
  if (typeof window !== 'undefined') {
    document.removeEventListener('click', onDocClick)
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('resize', updatePosition)
    window.removeEventListener('scroll', updatePosition, true)
  }
})

defineExpose({
  close: () => setOpen(false),
  open: () => setOpen(true)
})
</script>

<style lang="scss" src="./popover.scss" />
