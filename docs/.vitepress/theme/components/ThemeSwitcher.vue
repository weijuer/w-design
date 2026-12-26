<template>
  <div class="vp-theme-switcher" title="切换站点皮肤主题色">
    <button
      v-for="preset in presets"
      :key="preset.id"
      type="button"
      class="vp-theme-switcher__dot"
      :class="{ 'is-active': activeId === preset.id }"
      :style="{ backgroundColor: preset.color }"
      :aria-label="`切换皮肤：${preset.label}`"
      @click="applyTheme(preset)"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

interface ThemePreset {
  id: string
  label: string
  color: string
}

const presets: ThemePreset[] = [
  { id: 'aurora', label: '极光紫', color: '#4827ec' },
  { id: 'cobalt', label: '星际蓝', color: '#2563eb' },
  { id: 'emerald', label: '翡翠绿', color: '#059669' },
  { id: 'amber', label: '琥珀金', color: '#d97706' },
  { id: 'rose', label: '曜石粉', color: '#e11d48' }
]

const STORAGE_KEY = 'w-design-docs-theme-preset'
const activeId = ref('aurora')

const applyTheme = (preset: ThemePreset) => {
  activeId.value = preset.id
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    root.style.setProperty('--color-primary', preset.color)
    root.style.setProperty('--focus', preset.color)
    root.style.setProperty('--vp-c-brand-1', preset.color)
    root.style.setProperty(
      '--w-primary-soft',
      `color-mix(in oklab, ${preset.color} 12%, transparent)`
    )
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('w-theme-change', { detail: { primaryColor: preset.color } })
    )
  }
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, preset.id)
  }
}

onMounted(() => {
  if (typeof localStorage === 'undefined') return
  const saved = localStorage.getItem(STORAGE_KEY)
  const found = presets.find(p => p.id === saved)
  if (found) applyTheme(found)
})
</script>

<style scoped>
.vp-theme-switcher {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  margin-left: 12px;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: color-mix(in oklab, var(--vp-c-bg-soft) 80%, transparent);
}

.vp-theme-switcher__dot {
  width: 14px;
  height: 14px;
  padding: 0;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  transition:
    transform 0.16s ease,
    box-shadow 0.16s ease;
}

.vp-theme-switcher__dot:hover {
  transform: scale(1.18);
}

.vp-theme-switcher__dot.is-active {
  box-shadow:
    0 0 0 2px var(--vp-c-bg),
    0 0 0 3.5px currentColor;
  transform: scale(1.1);
}
</style>
