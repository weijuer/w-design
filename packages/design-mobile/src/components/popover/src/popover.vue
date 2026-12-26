<template>
  <div ref="rootRef" class="wm-popover-wrapper">
    <div class="wm-popover__reference" @click="toggle">
      <slot name="reference"></slot>
    </div>
    <Transition name="wm-popover-zoom">
      <div
        v-if="show"
        class="wm-popover"
        :class="[`wm-popover--${placement}`, `wm-popover--${theme}`, { 'is-glass': glass }]"
        role="menu"
      >
        <div class="wm-popover__arrow" />
        <div class="wm-popover__content">
          <slot>
            <button
              v-for="(action, idx) in actions"
              :key="action.text"
              type="button"
              role="menuitem"
              class="wm-popover__action"
              :class="{ 'is-disabled': action.disabled }"
              :style="action.color ? { color: action.color } : undefined"
              :disabled="action.disabled"
              @click="onSelect(action, idx)"
            >
              <WmIcon v-if="action.icon" :name="action.icon" class="wm-popover__action-icon" />
              <span>{{ action.text }}</span>
            </button>
          </slot>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { WmIcon } from '../../icon'
import { type MobilePopoverAction, wmPopoverEmits, wmPopoverProps } from './interface'

defineOptions({ name: 'WmPopover' })
const props = defineProps(wmPopoverProps)
const emit = defineEmits(wmPopoverEmits)
const rootRef = ref<HTMLElement | null>(null)

const toggle = () => {
  emit('update:show', !props.show)
}

const onSelect = (action: MobilePopoverAction, idx: number) => {
  if (action.disabled) return
  emit('select', action, idx)
  if (props.closeOnClickAction) {
    emit('update:show', false)
  }
}

const onDocClick = (e: MouseEvent) => {
  if (!props.show || !rootRef.value) return
  if (!rootRef.value.contains(e.target as Node)) {
    emit('update:show', false)
  }
}

onMounted(() => {
  if (typeof document !== 'undefined') {
    document.addEventListener('click', onDocClick)
  }
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined') {
    document.removeEventListener('click', onDocClick)
  }
})
</script>

<style lang="scss" src="./popover.scss" />
