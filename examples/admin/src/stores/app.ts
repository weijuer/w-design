import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export interface TabItem {
  path: string
  title: string
  icon?: string
}

export const useAppStore = defineStore('app', () => {
  const isDark = ref(false)
  const brandColor = ref('#4827ec')
  const isMobile = ref(false)
  const asideCollapsed = ref(false)
  const mobileMenuOpen = ref(false)

  const visitedTabs = ref<TabItem[]>([
    { path: '/dashboard', title: 'menu.dashboard', icon: 'bar-chart' }
  ])

  const asideWidth = computed(() => {
    if (isMobile.value) return '240px'
    return asideCollapsed.value ? '64px' : '220px'
  })

  watch(isDark, val => {
    document.documentElement.classList.toggle('dark', val)
  })

  function setMobile(val: boolean) {
    isMobile.value = val
    if (val) asideCollapsed.value = false
  }

  function toggleCollapse() {
    asideCollapsed.value = !asideCollapsed.value
  }

  function toggleDark() {
    isDark.value = !isDark.value
  }

  function openTab(tab: TabItem) {
    const exists = visitedTabs.value.find(t => t.path === tab.path)
    if (!exists) {
      visitedTabs.value.push(tab)
    }
  }

  function closeTab(path: string): string | null {
    const idx = visitedTabs.value.findIndex(t => t.path === path)
    if (idx === -1) return null
    visitedTabs.value.splice(idx, 1)
    if (visitedTabs.value.length === 0) return '/dashboard'
    return (visitedTabs.value[idx - 1] || visitedTabs.value[idx])?.path || null
  }

  function closeOtherTabs(currentPath: string) {
    visitedTabs.value = visitedTabs.value.filter(
      t => t.path === '/dashboard' || t.path === currentPath
    )
  }

  function closeAllTabs(): string {
    visitedTabs.value = visitedTabs.value.filter(t => t.path === '/dashboard')
    return '/dashboard'
  }

  return {
    isDark,
    brandColor,
    isMobile,
    asideCollapsed,
    mobileMenuOpen,
    visitedTabs,
    asideWidth,
    setMobile,
    toggleCollapse,
    toggleDark,
    openTab,
    closeTab,
    closeOtherTabs,
    closeAllTabs
  }
})
