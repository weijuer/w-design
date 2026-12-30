<script setup lang="ts">
import { type Ref, computed, nextTick, onMounted, onUnmounted, provide, ref, watch } from 'vue'
import type { Tab } from './tab.vue'

defineOptions({
  name: 'WTabs'
})

const props = defineProps({
  modelValue: {
    type: Number,
    default: 0
  },
  variant: {
    type: String as () =>
      | 'default'
      | 'solid'
      | 'pills'
      | 'underlined'
      | 'underline'
      | 'bordered'
      | 'light'
      | 'cards',
    default: 'default',
    validator: (value: string) =>
      [
        'default',
        'solid',
        'pills',
        'underlined',
        'underline',
        'bordered',
        'light',
        'cards'
      ].includes(value)
  },
  color: {
    type: String as () => 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger',
    default: 'primary'
  },
  size: {
    type: String as () => 'sm' | 'md' | 'lg',
    default: 'md'
  },
  radius: {
    type: String as () => 'none' | 'sm' | 'md' | 'lg' | 'full',
    default: 'md'
  },
  position: {
    type: String as () => 'top' | 'bottom' | 'left' | 'right',
    default: 'top'
  },
  grow: {
    type: Boolean,
    default: false
  },
  centered: {
    type: Boolean,
    default: false
  },
  glass: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:modelValue', 'change'])

export interface TabsProvider {
  activeIndex: Ref<number>
  tabs: Ref<Tab[]>
  registerTab: (tab: Tab) => void
}

const activeIndex = ref(props.modelValue)
const headerRef = ref<HTMLElement | null>(null)
const tabButtonsRef = ref<any[]>([])
const tabs = ref<Tab[]>([])
const sliderStyle = ref({})
const showSlider = ref(false)

const normalizedVariant = computed(() => {
  if (props.variant === 'solid') return 'pills'
  if (props.variant === 'underlined') return 'underline'
  return props.variant
})

const hasSlidingCursor = computed(() =>
  ['pills', 'underline', 'bordered', 'light'].includes(normalizedVariant.value)
)

const tabClass = computed(() => {
  const { position, glass, color, size, radius } = props
  return [
    normalizedVariant.value ? `w-tabs--${normalizedVariant.value}` : '',
    position ? `w-tabs--${position}` : '',
    `w-tabs--color-${color}`,
    `w-tabs--size-${size}`,
    `w-tabs--radius-${radius}`,
    { 'is-glass': glass }
  ]
})

// 导航栏样式
const navStyle = computed(() => ({
  justifyContent: props.centered ? 'center' : 'flex-start'
}))

// 监听modelValue变化
watch(
  () => props.modelValue,
  newValue => {
    activeIndex.value = newValue
    updateSliderPosition()
  }
)

// 监听activeIndex变化
watch(activeIndex, newValue => {
  emit('update:modelValue', newValue)
  updateSliderPosition()
})

function setActiveTab(index: number) {
  if (tabs.value[index] && !tabs.value[index].disabled) {
    activeIndex.value = index
    emit('change', tabs.value[index].name, index)
  }
}

// 更新滑块位置
async function updateSliderPosition() {
  await nextTick()

  if (!hasSlidingCursor.value || !tabButtonsRef.value.length) return

  const activeTab = tabButtonsRef.value[activeIndex.value] as HTMLElement | undefined
  if (!activeTab) return

  sliderStyle.value = {
    width: `${activeTab.offsetWidth}px`,
    height: normalizedVariant.value !== 'underline' ? `${activeTab.offsetHeight}px` : undefined,
    transform: `translateX(${activeTab.offsetLeft}px)`
  }

  showSlider.value = true
}

provide('w-tabs', {
  activeIndex,
  tabs,
  registerTab: (tab: Tab) => {
    tabs.value.push(tab)
  }
})

// 初始化
onMounted(() => {
  updateSliderPosition()
  window.addEventListener('resize', updateSliderPosition)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateSliderPosition)
})
</script>

<template>
  <div class="w-tabs" :class="tabClass">
    <div ref="headerRef" class="w-tabs__header">
      <div class="w-tabs__nav" :style="navStyle">
        <button
          v-for="(tab, index) in tabs"
          :key="index"
          ref="tabButtonsRef"
          class="w-tab-button"
          :class="{ active: activeIndex === index, disabled: tab.disabled }"
          @click="setActiveTab(index)"
        >
          <slot v-if="tab.icon" name="icon">
            <i :class="tab.icon" />
          </slot>
          {{ tab.title }}
        </button>
        <div v-if="showSlider && hasSlidingCursor" class="w-tab__slider" :style="sliderStyle" />
      </div>
    </div>
    <div class="w-tabs__content">
      <slot />
    </div>
  </div>
</template>

<style scoped lang="scss">
.w-tabs {
  --w-tabs-accent: var(--color-primary, #4827ec);
  --w-tabs-active-text: #ffffff;
  --w-tabs-radius: var(--w-radius-small, 8px);
  --w-tabs-pad: 0.35rem 0.75rem;
  --w-tabs-font: 0.875rem;
  margin: 0;
  padding: 0;

  &--color-default {
    --w-tabs-accent: var(--w-text-color, #0f172a);
    --w-tabs-active-text: var(--w-bg-color, #ffffff);
  }
  &--color-primary {
    --w-tabs-accent: var(--color-primary, #4827ec);
  }
  &--color-secondary {
    --w-tabs-accent: var(--color-info, #1890ff);
  }
  &--color-success {
    --w-tabs-accent: var(--color-success, #52c41a);
  }
  &--color-warning {
    --w-tabs-accent: var(--color-warning, #faad14);
  }
  &--color-danger {
    --w-tabs-accent: var(--color-danger, #ff4d4f);
  }

  &--size-sm {
    --w-tabs-pad: 0.25rem 0.6rem;
    --w-tabs-font: 0.75rem;
  }
  &--size-md {
    --w-tabs-pad: 0.35rem 0.75rem;
    --w-tabs-font: 0.875rem;
  }
  &--size-lg {
    --w-tabs-pad: 0.5rem 1rem;
    --w-tabs-font: 0.9375rem;
  }

  &--radius-none {
    --w-tabs-radius: 0px;
  }
  &--radius-sm {
    --w-tabs-radius: var(--w-radius-tiny, 4px);
  }
  &--radius-md {
    --w-tabs-radius: var(--w-radius-small, 8px);
  }
  &--radius-lg {
    --w-tabs-radius: var(--w-radius-medium, 12px);
  }
  &--radius-full {
    --w-tabs-radius: var(--w-radius-full, 9999px);
  }

  .w-tabs__header {
    display: flex;
    margin-bottom: 1rem;
    border-bottom: 1px solid var(--w-border-color, #e5e7eb);
    overflow-x: auto;
    scrollbar-width: none;
    box-sizing: border-box;

    &::-webkit-scrollbar {
      display: none;
    }

    .w-tabs__nav {
      position: relative;
      display: flex;
      width: 100%;
      gap: var(--w-radius-small, 8px);
    }

    .w-tab__slider {
      position: absolute;
      left: 0;
      top: 0;
      background-color: var(--w-tabs-accent);
      box-shadow: 0 4px 10px -2px color-mix(in oklab, var(--w-tabs-accent) 32%, transparent);
      border-radius: var(--w-tabs-radius);
      transition:
        transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
        width 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      z-index: 0;
    }

    .w-tab-button {
      flex: v-bind('grow ? 1 : "none"');

      display: flex;
      align-items: center;
      gap: 0.25rem;
      position: relative;
      padding: var(--w-tabs-pad);
      background: none;
      border-radius: var(--w-tabs-radius);
      border: none;
      cursor: pointer;
      font-size: var(--w-tabs-font);
      font-weight: 500;
      color: var(--w-text-secondary, #6b7280);
      white-space: nowrap;
      box-sizing: border-box;
      transition:
        color 0.2s ease,
        background-color 0.2s ease,
        border-color 0.2s ease;

      &:hover {
        color: var(--w-tabs-accent);
        opacity: 0.9;
      }

      &.active {
        color: var(--w-tabs-active-text, #ffffff);
        background-color: var(--w-tabs-accent);
      }

      &.disabled {
        opacity: 0.5;
        cursor: not-allowed;

        &:hover {
          color: var(--w-text-secondary, #6b7280);
          background: none;
        }
      }
    }
  }

  .w-tabs__content {
    position: relative;
    min-height: 0;
  }

  &.w-tabs--pills,
  &.w-tabs--bordered,
  &.w-tabs--light {
    --tabs-pills-radius: var(--w-tabs-radius);

    .w-tabs__header {
      background-color: var(--w-fill-light, #f3f4f6);
      border-bottom: none;
      padding: 4px;
      border-radius: var(--tabs-pills-radius);

      .w-tab-button {
        border-radius: var(--tabs-pills-radius);
        background-color: transparent;
        z-index: 1;

        &.active {
          color: var(--w-tabs-active-text, #ffffff);
          background-color: transparent;
        }
      }

      .w-tab__slider {
        border-radius: var(--tabs-pills-radius);
      }
    }
  }

  &.w-tabs--bordered .w-tabs__header {
    background-color: transparent;
    border: 1px solid var(--w-border-color, #e5e7eb);
  }

  &.w-tabs--light .w-tabs__header {
    background-color: transparent;
    padding: 0;
  }

  &.w-tabs--underline {
    .w-tabs__header {
      border-bottom: 1px solid var(--w-border-color, #e5e7eb);

      .w-tab__slider {
        top: auto;
        bottom: 0;
        height: 2px;
        box-shadow: none;
      }

      .w-tab-button {
        border-bottom: 2px solid transparent;
        border-radius: 0;
        margin-bottom: -1px;

        &.active {
          box-shadow: none;
          background-color: transparent;
          color: var(--w-tabs-accent);
        }
      }
    }
  }

  &.is-glass:not(.w-tabs--underline):not(.w-tabs--cards) {
    .w-tabs__header {
      background: var(--w-glass-bg, rgba(255, 255, 255, 0.72));
      backdrop-filter: var(--w-glass-blur, blur(18px) saturate(180%));
      -webkit-backdrop-filter: var(--w-glass-blur, blur(18px) saturate(180%));
      border: 1px solid var(--w-glass-border, rgba(255, 255, 255, 0.56));
      box-shadow: var(--w-glass-shadow, 0 12px 32px -8px rgba(15, 23, 42, 0.14));
      border-radius: var(--w-radius-medium, 12px);
      padding: 4px;
    }
  }

  &.w-tabs--cards {
    .w-tabs__header {
      margin-bottom: -1px;
      border-bottom: none;
      overflow-x: visible;
    }

    .w-tabs__nav {
      gap: 4px;
    }

    .w-tab-button {
      border: 1px solid var(--w-border-color, #e5e7eb);
      background-color: var(--w-fill-light, #f3f4f6);
      color: var(--w-text-secondary, #6b7280);
      border-radius: var(--w-tabs-radius) var(--w-tabs-radius) 0 0;
      position: relative;
      z-index: 0;

      &.active {
        background-color: var(--w-bg-elevated, var(--w-bg-color, #ffffff));
        color: var(--w-tabs-accent);
        border-color: var(--w-border-color, #e5e7eb);
        border-bottom-color: var(--w-bg-elevated, var(--w-bg-color, #ffffff));
        z-index: 2;
      }
    }

    .w-tabs__content {
      border: 1px solid var(--w-border-color, #e5e7eb);
      border-radius: var(--w-radius-small, 8px);
      padding: 1rem 1.25rem;
      background: var(--w-bg-elevated, var(--w-bg-color, #ffffff));
      position: relative;
      z-index: 1;
    }
  }
}

@media (max-width: 640px) {
  .w-tabs__nav {
    gap: 0.25rem;
  }

  .w-tab-button {
    padding: var(--w-radius-small, 8px) 0.75rem;
    font-size: 0.875rem;
  }
}
</style>
