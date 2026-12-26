<template>
  <component
    :is="tag"
    class="wm-config-provider"
    :class="{ dark: resolvedTheme === 'dark', 'is-glass': glass }"
    :data-theme="resolvedTheme"
    :style="cssVars"
  >
    <slot></slot>
  </component>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, ref } from 'vue'
import { MOBILE_CONFIG_KEY, type MobileConfigContext, wmConfigProviderProps } from './interface'

defineOptions({ name: 'WmConfigProvider' })

const props = defineProps(wmConfigProviderProps)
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

const resolvedTheme = computed<'light' | 'dark'>(() =>
  props.theme === 'auto' ? (prefersDark.value ? 'dark' : 'light') : props.theme
)

const cssVars = computed<Record<string, string>>(() => {
  const vars: Record<string, string> = {}
  const o = props.themeOverrides
  if (!o) return vars
  if (o.primaryColor) {
    vars['--color-primary'] = o.primaryColor
    vars['--focus'] = o.primaryColor
    vars['--w-primary-soft'] = `color-mix(in oklab, ${o.primaryColor} 12%, transparent)`
  }
  if (o.successColor) vars['--color-success'] = o.successColor
  if (o.warningColor) vars['--color-warning'] = o.warningColor
  if (o.dangerColor) vars['--color-danger'] = o.dangerColor
  if (o.navbarHeight) vars['--wm-navbar-height'] = o.navbarHeight
  if (o.tabbarHeight) vars['--wm-tabbar-height'] = o.tabbarHeight
  if (o.radiusSmall) vars['--w-radius-small'] = o.radiusSmall
  if (o.radiusMedium) vars['--w-radius-medium'] = o.radiusMedium
  if (o.radiusLarge) vars['--w-radius-large'] = o.radiusLarge
  return vars
})

const context = computed<MobileConfigContext>(() => ({
  theme: resolvedTheme.value,
  glass: props.glass,
  zIndex: props.zIndex,
  themeOverrides: props.themeOverrides
}))

provide(MOBILE_CONFIG_KEY, context)
</script>

<style lang="scss" src="./config-provider.scss" />
