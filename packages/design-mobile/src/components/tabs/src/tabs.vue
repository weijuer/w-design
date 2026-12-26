<template>
  <div class="wm-tabs" :class="{ 'is-animated': animated }">
    <div
      ref="navRef"
      class="wm-tabs__nav"
      :class="{ 'is-shrink': shrink, 'has-border': border }"
      role="tablist"
    >
      <button
        v-for="(tab, idx) in tabs"
        :key="tab.name"
        :ref="el => setTabRef(el as HTMLButtonElement | null, idx)"
        type="button"
        role="tab"
        class="wm-tabs__tab"
        :class="{ 'is-active': modelValue === tab.name, 'is-disabled': tab.disabled }"
        :aria-selected="modelValue === tab.name"
        :disabled="tab.disabled"
        @click="onSelect(tab)"
      >
        <span>{{ tab.title }}</span>
      </button>
      <span v-if="lineReady" class="wm-tabs__line" :style="lineStyle" aria-hidden="true" />
    </div>
    <div class="wm-tabs__content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue'
import {
  MOBILE_TABS_KEY,
  type MobileTabMeta,
  type MobileTabName,
  wmTabsEmits,
  wmTabsProps
} from './interface'

defineOptions({ name: 'WmTabs' })
const props = defineProps(wmTabsProps)
const emit = defineEmits(wmTabsEmits)
const tabs = ref<MobileTabMeta[]>([])
const navRef = ref<HTMLElement | null>(null)
const tabRefs = ref<Array<HTMLButtonElement | null>>([])
const lineX = ref(0)
const lineReady = ref(false)
let resizeObserver: ResizeObserver | null = null

const setTabRef = (el: HTMLButtonElement | null, idx: number) => {
  tabRefs.value[idx] = el
}

const updateLine = async () => {
  await nextTick()
  const idx = tabs.value.findIndex(t => t.name === props.modelValue)
  const el = idx >= 0 ? tabRefs.value[idx] : null
  if (!el) {
    lineReady.value = false
    return
  }
  lineX.value = el.offsetLeft + el.offsetWidth / 2 - 12
  lineReady.value = el.offsetWidth > 0
}

const lineStyle = computed(() => ({
  transform: `translate3d(${lineX.value}px, 0, 0)`
}))

const register = (tab: MobileTabMeta) => {
  const idx = tabs.value.findIndex(t => t.name === tab.name)
  if (idx === -1) tabs.value.push(tab)
  else tabs.value[idx] = tab
  updateLine()
}

const unregister = (name: MobileTabName) => {
  tabs.value = tabs.value.filter(t => t.name !== name)
  updateLine()
}

const onSelect = (tab: MobileTabMeta) => {
  if (tab.disabled || tab.name === props.modelValue) return
  emit('update:modelValue', tab.name)
  emit('change', tab.name)
}

onMounted(() => {
  updateLine()
  if (typeof ResizeObserver !== 'undefined' && navRef.value) {
    resizeObserver = new ResizeObserver(() => {
      updateLine()
    })
    resizeObserver.observe(navRef.value)
  }
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  resizeObserver = null
})

watch(() => [props.modelValue, props.shrink], updateLine)

provide(MOBILE_TABS_KEY, {
  active: computed(() => props.modelValue),
  register,
  unregister
})
</script>

<style lang="scss" src="./tabs.scss" />
