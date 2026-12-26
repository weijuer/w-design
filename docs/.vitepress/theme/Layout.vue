<template>
  <DefaultTheme.Layout>
    <template #nav-bar-content-after>
      <ThemeSwitcher />
    </template>
    <template #layout-bottom>
      <MobileSimulator v-if="isMobileRoute" />
    </template>
  </DefaultTheme.Layout>
</template>

<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import MobileSimulator from './components/MobileSimulator.vue'
import ThemeSwitcher from './components/ThemeSwitcher.vue'

const route = useRoute()
const isMobileRoute = computed(() => route.path.includes('/mobile/'))

watchEffect(() => {
  if (typeof document !== 'undefined') {
    document.body.classList.toggle('has-mobile-simulator', isMobileRoute.value)
  }
})
</script>
