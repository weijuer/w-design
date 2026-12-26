<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { WBackTop, WWatermark } from 'w-design-vue'
import AdminHeader from '@/components/admin/AdminHeader.vue'
import AdminSidebar from '@/components/admin/AdminSidebar.vue'
import AdminTabs from '@/components/admin/AdminTabs.vue'
import { useAppStore } from '@/stores/app'
import { useMediaStore } from '@/stores/media'

const route = useRoute()
const appStore = useAppStore()
const mediaStore = useMediaStore()

const mainScrollRef = ref<HTMLElement | null>(null)

const handleResize = () => appStore.setMobile(window.innerWidth < 1024)

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})

watch(
  () => route.path,
  () => {
    appStore.openTab({
      path: route.path,
      title: (route.meta?.title as string) || (route.name as string),
      icon: (route.meta as Record<string, unknown>)?.icon as string | undefined
    })
    if (appStore.isMobile) appStore.mobileMenuOpen = false
    mainScrollRef.value?.scrollTo?.({ top: 0, behavior: 'smooth' })
  },
  { immediate: true }
)

const adminClass = computed(() => ({
  dark: appStore.isDark,
  collapsed: appStore.asideCollapsed && !appStore.isMobile,
  mobile: appStore.isMobile
}))
</script>

<template>
  <WWatermark
    :content="mediaStore.watermarkEnabled ? ['W.Media Studio', '超级自媒体运营中台'] : ''"
    :gap="[140, 110]"
    :color="'rgba(72, 39, 236, 0.06)'"
  >
    <div
      class="admin-shell"
      :class="adminClass"
      :style="{ '--color-primary': appStore.brandColor }"
    >
      <div
        v-if="appStore.isMobile && appStore.mobileMenuOpen"
        class="admin-mobile-mask"
        @click="appStore.mobileMenuOpen = false"
      />

      <AdminSidebar />

      <div
        class="admin-main-wrap"
        :style="{ marginLeft: appStore.isMobile ? '0' : appStore.asideWidth }"
      >
        <AdminHeader />
        <AdminTabs />
        <main ref="mainScrollRef" class="admin-main">
          <div class="admin-main__inner">
            <router-view v-slot="{ Component }">
              <transition name="fade" mode="out-in">
                <component :is="Component" />
              </transition>
            </router-view>
          </div>
          <WBackTop />
        </main>
      </div>
    </div>
  </WWatermark>
</template>

<style>
.admin-shell {
  min-height: 100vh;
  display: flex;
  --w-bg-color: #ffffff;
  --w-glass-bg: rgba(255, 255, 255, 0.8);
  --w-fill-light: #f4f5fa;
  --w-text-color: #0f172a;
  --w-text-secondary: #64748b;
  --w-border-color: #e2e8f0;
  --w-hover-bg: #eef2ff;
  font-variant-numeric: tabular-nums;
  background:
    radial-gradient(circle at 12% 0%, rgba(72, 39, 236, 0.06), transparent 36%),
    radial-gradient(circle at 88% 10%, rgba(16, 185, 129, 0.04), transparent 32%),
    var(--w-fill-light);
  color: var(--w-text-color);
  transition:
    background 0.25s,
    color 0.25s;
}

.admin-shell.dark {
  --w-bg-color: #111217;
  --w-glass-bg: rgba(17, 18, 23, 0.82);
  --w-fill-light: #09090d;
  --w-text-color: #f4f4f5;
  --w-text-secondary: #94a3b8;
  --w-border-color: rgba(255, 255, 255, 0.08);
  --w-hover-bg: rgba(72, 39, 236, 0.16);
  background:
    radial-gradient(circle at 15% 0%, rgba(72, 39, 236, 0.14), transparent 40%),
    radial-gradient(circle at 85% 15%, rgba(236, 72, 153, 0.08), transparent 35%),
    var(--w-fill-light);
}

.admin-mobile-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 95;
}

.admin-main-wrap {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  transition: margin-left 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.admin-main {
  flex: 1;
  padding: 20px 24px 36px;
}

.admin-main__inner {
  max-width: 1440px;
  margin: 0 auto;
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>
