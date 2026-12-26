<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import type { HoverCardProps } from './interface'

defineOptions({ name: 'WHoverCard' })

const props = withDefaults(defineProps<HoverCardProps>(), {
  placement: 'bottom',
  openDelay: 180,
  closeDelay: 140,
  width: '280px',
  showArrow: true,
  glass: true
})

const open = ref(false)
let openTimer: ReturnType<typeof setTimeout> | null = null
let closeTimer: ReturnType<typeof setTimeout> | null = null

const cardStyle = computed(() => ({
  width: typeof props.width === 'number' ? `${props.width}px` : props.width
}))

const clearTimers = () => {
  if (openTimer) {
    clearTimeout(openTimer)
    openTimer = null
  }
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
}

const handleEnter = () => {
  clearTimers()
  openTimer = setTimeout(() => {
    open.value = true
  }, props.openDelay)
}

const handleLeave = () => {
  clearTimers()
  closeTimer = setTimeout(() => {
    open.value = false
  }, props.closeDelay)
}

onBeforeUnmount(clearTimers)
</script>

<template>
  <div
    class="w-hover-card"
    @mouseenter="handleEnter"
    @mouseleave="handleLeave"
    @focusin="handleEnter"
    @focusout="handleLeave"
  >
    <div class="w-hover-card__trigger">
      <slot name="trigger" />
    </div>
    <Transition name="w-hover-card-fade">
      <div
        v-if="open"
        class="w-hover-card__panel"
        :class="[
          `is-${placement}`,
          { 'is-glass': glass, 'is-solid': !glass, 'is-arrowed': showArrow }
        ]"
        :style="cardStyle"
        role="tooltip"
      >
        <slot />
      </div>
    </Transition>
  </div>
</template>

<style lang="scss" src="./hover-card.scss" />
