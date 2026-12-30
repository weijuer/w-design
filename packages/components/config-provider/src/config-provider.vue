<template>
  <component
    :is="tag"
    class="w-config-provider"
    :class="{
      dark: resolvedTheme === 'dark',
      'is-glass': glass,
      'is-glass-refraction': refraction
    }"
    :data-theme="resolvedTheme"
    :data-glass-refraction="refraction ? 'true' : undefined"
    :style="cssVars"
  >
    <WLiquidGlassFilter v-if="refraction" />
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue'
import WLiquidGlassFilter from '../../liquid-glass/src/liquid-glass-filter.vue'
import { CONFIG_PROVIDER_KEY, type ConfigProviderContext, configProviderProps } from './interface'

defineOptions({
  name: 'WConfigProvider'
})

const props = defineProps(configProviderProps)
const prefersDark = ref(false)

let mediaQuery: MediaQueryList | null = null
const onMediaChange = (e: MediaQueryListEvent) => {
  prefersDark.value = e.matches
}

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    prefersDark.value = mediaQuery.matches
    mediaQuery.addEventListener?.('change', onMediaChange)
  }
})

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener?.('change', onMediaChange)
})

const resolvedTheme = computed<'light' | 'dark'>(() => {
  if (props.theme === 'auto') {
    return prefersDark.value ? 'dark' : 'light'
  }
  return props.theme
})

const cssVars = computed<Record<string, string>>(() => {
  const vars: Record<string, string> = {}
  const o = props.themeOverrides
  if (!o) return vars

  if (o.primaryColor) {
    vars['--color-primary'] = o.primaryColor
    vars['--focus'] = o.primaryColor
    vars['--w-primary-soft'] = `color-mix(in oklab, ${o.primaryColor} 12%, transparent)`
    vars['--w-primary-hover'] = `color-mix(in oklab, ${o.primaryColor} 88%, #ffffff)`
    vars['--w-primary-active'] = `color-mix(in oklab, ${o.primaryColor} 85%, #000000)`
  }
  if (o.successColor) {
    vars['--color-success'] = o.successColor
    vars['--w-success-soft'] = `color-mix(in oklab, ${o.successColor} 14%, transparent)`
  }
  if (o.warningColor) {
    vars['--color-warning'] = o.warningColor
    vars['--w-warning-soft'] = `color-mix(in oklab, ${o.warningColor} 14%, transparent)`
  }
  if (o.dangerColor) {
    vars['--color-danger'] = o.dangerColor
    vars['--w-danger-soft'] = `color-mix(in oklab, ${o.dangerColor} 14%, transparent)`
  }
  if (o.infoColor) {
    vars['--color-info'] = o.infoColor
    vars['--w-info-soft'] = `color-mix(in oklab, ${o.infoColor} 14%, transparent)`
  }
  if (o.radiusTiny) vars['--w-radius-tiny'] = o.radiusTiny
  if (o.radiusSmall) vars['--w-radius-small'] = o.radiusSmall
  if (o.radiusMedium) vars['--w-radius-medium'] = o.radiusMedium
  if (o.radiusLarge) vars['--w-radius-large'] = o.radiusLarge
  if (o.glassBg) vars['--w-glass-bg'] = o.glassBg
  if (o.glassBlur) vars['--w-glass-blur'] = o.glassBlur

  for (const [key, val] of Object.entries(o)) {
    if (key.startsWith('--') && val) {
      vars[key] = val
    }
  }

  return vars
})

const appliedGlobalKeys: string[] = []
watch(
  [() => props.global, resolvedTheme, cssVars],
  ([isGlobal, themeVal, vars]) => {
    if (typeof document === 'undefined' || !isGlobal) return
    const root = document.documentElement
    root.classList.toggle('dark', themeVal === 'dark')
    root.setAttribute('data-theme', themeVal)

    for (const key of appliedGlobalKeys) {
      root.style.removeProperty(key)
    }
    appliedGlobalKeys.length = 0

    for (const [key, val] of Object.entries(vars)) {
      root.style.setProperty(key, val)
      appliedGlobalKeys.push(key)
    }
  },
  { immediate: true }
)

const context = computed<ConfigProviderContext>(() => ({
  theme: resolvedTheme.value,
  size: props.size,
  locale: props.locale,
  glass: props.glass,
  liquidLight: props.liquidLight,
  refraction: props.refraction,
  zIndex: props.zIndex,
  themeOverrides: props.themeOverrides
}))

provide(CONFIG_PROVIDER_KEY, context)
</script>

<style lang="scss" src="./config-provider.scss" />
