<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { WAside, WAvatar, WAvatarGroup, WIcon, WMenu, WMenuItem, WSubMenu } from 'w-design-vue'
import { type AppRoute, routes } from '@/router/routes'
import { useAppStore } from '@/stores/app'
import { useUserStore } from '@/stores/user'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const userStore = useUserStore()

const expandedKeys = ref<string[]>(['Intel'])

// WMenu is in single-select mode, so it expects one key rather than an array.
const selectedKey = computed(() => (route.name as string | undefined) ?? route.path)

watch(
  () => route.name,
  name => {
    if (['Hotspots', 'Collector', 'ViralBreakdown'].includes(String(name))) {
      if (!expandedKeys.value.includes('Intel')) expandedKeys.value.push('Intel')
    }
  },
  { immediate: true }
)

const menuGroups = computed(() => {
  const groupOrder = ['overview', 'creation', 'distribution', 'system']
  const groupLabels: Record<string, string> = {
    overview: 'menu.overview',
    creation: 'menu.creation',
    distribution: 'menu.distribution',
    system: 'menu.system'
  }
  const children = (routes[0].children || []) as AppRoute[]
  const grouped: Record<string, AppRoute[]> = {}
  children.forEach(r => {
    if (r.meta?.hidden) return
    const g = r.meta?.group || 'other'
    if (!grouped[g]) grouped[g] = []
    grouped[g].push(r)
  })
  return groupOrder
    .filter(g => grouped[g]?.length)
    .map(g => ({ key: g, label: groupLabels[g], items: grouped[g] }))
})

function findRouteByName(rs: AppRoute[], name: string): AppRoute | null {
  for (const r of rs) {
    if (r.name === name) return r
    if (r.children) {
      const found = findRouteByName(r.children, name)
      if (found) return found
    }
  }
  return null
}

function resolveRoutePath(r: AppRoute): string {
  const p = r.path || ''
  if (p.startsWith('/')) return p
  return `/${p}`
}

function onMenuSelect(key: string) {
  const found = findRouteByName(routes, key)
  if (found) {
    if (found.children?.length) {
      router.push(resolveRoutePath(found.children[0]))
    } else if (found.path) {
      router.push(resolveRoutePath(found))
    }
  }
}
</script>

<template>
  <WAside
    class="admin-aside"
    :width="appStore.asideWidth"
    :class="{
      'is-floating': appStore.isMobile && appStore.mobileMenuOpen,
      'is-hidden': appStore.isMobile && !appStore.mobileMenuOpen
    }"
  >
    <div class="admin-aside__inner">
      <div class="admin-aside__brand" @click="router.push('/dashboard')">
        <span class="admin-brand__logo">M</span>
        <div v-if="!appStore.asideCollapsed" class="admin-brand__text">
          <span class="admin-brand__title">W.Media</span>
          <span class="admin-brand__sub">超级自媒体中台</span>
        </div>
      </div>

      <div class="admin-aside__scroll">
        <WMenu
          v-model:expanded-keys="expandedKeys"
          :selected-keys="selectedKey"
          mode="inline"
          :class="{ 'w-menu--compact': appStore.asideCollapsed }"
          @select="onMenuSelect"
        >
          <template v-for="group in menuGroups" :key="group.key">
            <div v-if="!appStore.asideCollapsed" class="menu-group-label">{{ t(group.label) }}</div>
            <template v-for="r in group.items" :key="r.name">
              <WMenuItem
                v-if="!r.children || r.children.length === 0"
                :value="r.name"
                :title="t(r.meta?.title ?? '')"
              >
                <template #start>
                  <WIcon v-if="r.meta?.icon" :name="r.meta.icon" class="menu-item-icon" />
                </template>
                <template #end>
                  <span v-if="r.meta?.badge && !appStore.asideCollapsed" class="menu-badge">
                    {{ r.meta.badge }}
                  </span>
                </template>
              </WMenuItem>

              <WSubMenu v-else :value="r.name" :title="t(r.meta?.title ?? '')">
                <template #start>
                  <WIcon v-if="r.meta?.icon" :name="r.meta.icon" class="menu-item-icon" />
                </template>
                <WMenuItem
                  v-for="c in r.children"
                  :key="c.name"
                  :value="c.name"
                  :title="t(c.meta?.title ?? '')"
                >
                  <template #start>
                    <WIcon v-if="c.meta?.icon" :name="c.meta.icon" class="menu-item-icon" />
                  </template>
                </WMenuItem>
              </WSubMenu>
            </template>
          </template>
        </WMenu>
      </div>

      <div class="admin-aside__footer">
        <button v-if="!appStore.isMobile" class="collapse-btn" @click="appStore.toggleCollapse()">
          <WIcon :name="appStore.asideCollapsed ? 'chevron-right' : 'chevron-left'" />
          <span v-if="!appStore.asideCollapsed">收起导航</span>
        </button>

        <div
          v-if="!appStore.asideCollapsed"
          class="aside-user-card"
          @click="router.push('/accounts')"
        >
          <WAvatarGroup :max="3" size="small" :avatar-props="{ bordered: true }">
            <WAvatar v-for="m in userStore.teamMembersList.slice(0, 4)" :key="m.key">
              {{ m.name.charAt(0) }}
            </WAvatar>
          </WAvatarGroup>
          <div class="aside-user-card__info">
            <div class="aside-user-card__count">7 大平台矩阵在线</div>
            <div class="aside-user-card__hint">点击管理运营账号</div>
          </div>
        </div>
      </div>
    </div>
  </WAside>
</template>

<style scoped>
.admin-aside {
  position: fixed !important;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
  background: var(--w-bg-color, #ffffff);
  border-right: 1px solid var(--w-border-color, #e5e7eb);
  transition:
    width 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    transform 0.25s;
}

.admin-aside.is-floating {
  transform: translateX(0);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.18);
}

.admin-aside.is-hidden {
  transform: translateX(-100%);
}

.admin-aside__inner {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.admin-aside__brand {
  height: 58px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid var(--w-border-color, #e5e7eb);
  cursor: pointer;
  flex-shrink: 0;
}

.admin-brand__logo {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--color-primary, #4827ec), #7c3aed);
  color: #ffffff;
  font-weight: 800;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(72, 39, 236, 0.28);
}

.admin-brand__text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.admin-brand__title {
  font-size: 15px;
  font-weight: 700;
  color: var(--w-text-color, #111827);
  line-height: 1.2;
}

.admin-brand__sub {
  font-size: 11px;
  color: var(--w-text-secondary, #6b7280);
}

.admin-aside__scroll {
  flex: 1;
  overflow-y: auto;
  padding: 12px 10px;
}

.menu-group-label {
  padding: 10px 12px 6px;
  font-size: 11px;
  font-weight: 600;
  color: var(--w-text-secondary, #9ca3af);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.menu-item-icon {
  font-size: 15px;
  flex-shrink: 0;
}

.menu-badge {
  margin-left: auto;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  background: rgba(239, 68, 68, 0.14);
  color: #ef4444;
}

.admin-aside__footer {
  padding: 12px;
  border-top: 1px solid var(--w-border-color, #e5e7eb);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.collapse-btn {
  width: 100%;
  height: 34px;
  border: 1px solid var(--w-border-color, #e5e7eb);
  border-radius: 8px;
  background: transparent;
  color: var(--w-text-secondary, #6b7280);
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.collapse-btn:hover {
  background: var(--w-hover-bg, #f3f4f6);
  color: var(--w-text-color, #111827);
}

.aside-user-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border-radius: 10px;
  background: var(--w-fill-light, #f4f5f9);
  cursor: pointer;
  transition: opacity 0.2s;
}

.aside-user-card:hover {
  opacity: 0.9;
}

.aside-user-card__info {
  min-width: 0;
}

.aside-user-card__count {
  font-size: 12px;
  font-weight: 600;
  color: var(--w-text-color, #111827);
}

.aside-user-card__hint {
  font-size: 11px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
