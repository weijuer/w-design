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
    <Transition name="w-popover-fade">
      <div
        v-if="isOpen"
        ref="panelRef"
        class="w-popover"
        :class="[`w-popover--${actualPlacement}`, { 'is-glass': glass, 'is-arrowed': showArrow }]"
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
let hoverTimer: ReturnType<typeof setTimeout> | undefined

const isControlled = computed(() => props.modelValue !== undefined)
const isOpen = computed(() => (isControlled.value ? Boolean(props.modelValue) : innerVisible.value))

const panelStyle = computed(() => {
  const style: Record<string, string> = {
    top: `${coords.value.top}px`,
    left: `${coords.value.left}px`,
    maxWidth: 'calc(100vw - 16px)'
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
  const panelRect = panelRef.value.getBoundingClientRect()
  const gap = props.offset
  let placement = props.placement

  // Flip axis when clipped by viewport
  const isTop = placement.startsWith('top')
  const isBottom = placement.startsWith('bottom')
  const alignedPlacement = placement.endsWith('-start') || placement.endsWith('-end')
  if (isTop && triggerRect.top - panelRect.height - gap < 0) {
    placement = placement.replace('top', 'bottom') as PopoverPlacement
  } else if (isBottom && triggerRect.bottom + panelRect.height + gap > window.innerHeight) {
    placement = placement.replace('bottom', 'top') as PopoverPlacement
  } else if (placement === 'left' && triggerRect.left - panelRect.width - gap < 0) {
    placement = 'right'
  } else if (
    placement === 'right' &&
    triggerRect.right + panelRect.width + gap > window.innerWidth
  ) {
    placement = 'left'
  }
  actualPlacement.value = placement

  let top = 0
  let left = 0
  if (placement.startsWith('top')) {
    top = triggerRect.top + window.scrollY - panelRect.height - gap
    left = alignedPlacement
      ? placement.endsWith('-end')
        ? triggerRect.right + window.scrollX - panelRect.width
        : triggerRect.left + window.scrollX
      : triggerRect.left + window.scrollX + (triggerRect.width - panelRect.width) / 2
  } else if (placement.startsWith('bottom')) {
    top = triggerRect.bottom + window.scrollY + gap
    left = alignedPlacement
      ? placement.endsWith('-end')
        ? triggerRect.right + window.scrollX - panelRect.width
        : triggerRect.left + window.scrollX
      : triggerRect.left + window.scrollX + (triggerRect.width - panelRect.width) / 2
  } else if (placement === 'left') {
    top = triggerRect.top + window.scrollY + (triggerRect.height - panelRect.height) / 2
    left = triggerRect.left + window.scrollX - panelRect.width - gap
  } else {
    top = triggerRect.top + window.scrollY + (triggerRect.height - panelRect.height) / 2
    left = triggerRect.right + window.scrollX + gap
  }

  const minLeft = window.scrollX + 8
  const maxLeft = window.scrollX + window.innerWidth - panelRect.width - 8
  const minTop = window.scrollY + 8
  const maxTop = window.scrollY + window.innerHeight - panelRect.height - 8
  coords.value = {
    top: Math.min(Math.max(minTop, top), Math.max(minTop, maxTop)),
    left: Math.min(Math.max(minLeft, left), Math.max(minLeft, maxLeft))
  }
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
    } else {
      document.removeEventListener('click', onDocClick)
      window.removeEventListener('keydown', onKeydown)
      window.removeEventListener('resize', updatePosition)
    }
  }
})

onBeforeUnmount(() => {
  clearTimeout(hoverTimer)
  if (typeof window !== 'undefined') {
    document.removeEventListener('click', onDocClick)
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('resize', updatePosition)
  }
})

defineExpose({
  close: () => setOpen(false),
  open: () => setOpen(true)
})
</script>

<style lang="scss" src="./popover.scss" />
