<template>
  <svg
    v-if="iconDef"
    class="w-icon"
    :class="sizeClass"
    :viewBox="iconDef.viewBox"
    :style="iconStyle"
    v-bind="$attrs"
    aria-hidden="true"
    v-html="iconDef.body"
    @click="emit('click', $event)"
  />
  <span
    v-else-if="$slots.default"
    class="w-icon w-icon--slot"
    :class="sizeClass"
    :style="iconStyle"
    v-bind="$attrs"
    aria-hidden="true"
    @click="emit('click', $event)"
  >
    <slot></slot>
  </span>
  <svg
    v-else
    class="w-icon"
    :class="sizeClass"
    :style="iconStyle"
    v-bind="$attrs"
    aria-hidden="true"
    @click="emit('click', $event)"
  >
    <use :href="symbolId" />
  </svg>
</template>

<script setup lang="ts">
import { type CSSProperties, computed } from 'vue'
import { iconMap } from '@w-design/icons'

defineOptions({
  name: 'WIcon',
  inheritAttrs: false
})

const ICON_ALIAS: Record<string, string> = {
  'arrow-up-outlined': 'arrow-up',
  'arrow-down-outlined': 'arrow-down',
  'arrow-left-outlined': 'arrow-left',
  'arrow-right-outlined': 'arrow-right',
  'chevron-right': 'arrow-right',
  delete: 'trash',
  check: 'check-outlined',
  download: 'arrow-down',
  exit: 'arrow-right',
  eye: 'search',
  inbox: 'folder',
  mail: 'message',
  notification: 'bell',
  'menu-fold': 'chevron-left',
  money: 'plus',
  lock: 'password-line',
  shield: 'check-outlined',
  privacy: 'check-outlined',
  smartphone: 'menu',
  mobile: 'menu',
  tablet: 'menu',
  monitor: 'menu',
  share: 'arrow-right',
  'shopping-cart': 'folder',
  'currency-dollar': 'plus',
  book: 'file',
  home: 'bar-chart',
  security: 'check-outlined'
}

const props = defineProps({
  prefix: {
    type: String,
    default: 'icon'
  },
  name: {
    type: String,
    default: ''
  },
  size: {
    type: [String, Number],
    default: 'medium'
  },
  color: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['click'])

const resolvedName = computed(() => (props.name ? (ICON_ALIAS[props.name] ?? props.name) : ''))
const iconDef = computed(() => (resolvedName.value ? iconMap[resolvedName.value] : undefined))
const symbolId = computed(() => `#${props.prefix}-${props.name}`)

const sizeClass = computed(() =>
  typeof props.size === 'string' && ['small', 'medium', 'large'].includes(props.size)
    ? `w-icon--${props.size}`
    : ''
)

const iconStyle = computed<CSSProperties>(() => {
  const style: CSSProperties = {}
  if (props.color) style.color = props.color
  if (typeof props.size === 'number') {
    style.fontSize = `${props.size}px`
  } else if (props.size && !['small', 'medium', 'large'].includes(props.size)) {
    style.fontSize = props.size
  }
  return style
})
</script>

<style lang="scss">
.w-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1em;
  height: 1em;
  max-width: 100%;
  vertical-align: -0.125em;
  pointer-events: none;
  fill: currentColor;
  overflow: hidden;

  &--small {
    font-size: 14px;
  }

  &--medium {
    font-size: 18px;
  }

  &--large {
    font-size: 24px;
  }

  &--slot svg {
    width: 1em;
    height: 1em;
  }
}
</style>
