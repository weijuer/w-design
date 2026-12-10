<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { WIcon, WTooltip } from 'w-design-vue'
import { useAppStore } from '@/stores/app'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const tabs = computed(() => appStore.visitedTabs)
const activePath = computed(() => route.path)

const formatTitle = (title: string) => (title.startsWith('menu.') ? t(title) : title)

const goToTab = (path: string) => {
  router.push(path)
}

const closeTab = (path: string, e: MouseEvent) => {
  e.stopPropagation()
  const target = appStore.closeTab(path)
  if (target && route.path === path) {
    router.push(target)
  }
}

const closeOtherTabs = () => {
  appStore.closeOtherTabs(activePath.value)
}

const refresh = () => {
  router.go(0)
}
</script>

<template>
  <div class="admin-tabs">
    <div class="admin-tabs__list">
      <button
        v-for="tab in tabs"
        :key="tab.path"
        class="admin-tab-item"
        :class="{ 'is-active': activePath === tab.path }"
        @click="goToTab(tab.path)"
      >
        <WIcon v-if="tab.icon" :name="tab.icon" />
        <span class="admin-tab-item__label">{{ formatTitle(tab.title) }}</span>
        <span
          v-if="tab.path !== '/dashboard'"
          class="admin-tab-item__close"
          @click="closeTab(tab.path, $event)"
        >
          ×
        </span>
      </button>
    </div>

    <div class="admin-tabs__actions">
      <WTooltip :content="t('tab.refresh')">
        <button class="tabs-action-btn" @click="refresh">
          <WIcon name="refresh" />
        </button>
      </WTooltip>
      <WTooltip :content="t('tab.closeOthers')">
        <button class="tabs-action-btn" @click="closeOtherTabs">
          <WIcon name="close" />
        </button>
      </WTooltip>
    </div>
  </div>
</template>

<style scoped>
.admin-tabs {
  height: 42px;
  width: 100%;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: var(--w-bg-color, #ffffff);
  border-bottom: 1px solid var(--w-border-color, #e5e7eb);
}

.admin-tabs__list {
  display: flex;
  align-items: center;
  gap: 6px;
  overflow-x: auto;
  scrollbar-width: none;
}

.admin-tabs__list::-webkit-scrollbar {
  display: none;
}

.admin-tab-item {
  height: 28px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--w-text-secondary, #6b7280);
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.2s;
}

.admin-tab-item:hover {
  background: var(--w-hover-bg, #f3f4f6);
  color: var(--w-text-color, #111827);
}

.admin-tab-item.is-active {
  background: var(--color-primary, #4827ec);
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(72, 39, 236, 0.24);
}

.admin-tab-item__label {
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.admin-tab-item__close {
  font-size: 14px;
  line-height: 1;
  opacity: 0.75;
  padding: 0 2px;
}

.admin-tab-item__close:hover {
  opacity: 1;
}

.admin-tabs__actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.tabs-action-btn {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: var(--w-text-secondary, #6b7280);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.tabs-action-btn:hover {
  background: var(--w-hover-bg, #f3f4f6);
  color: var(--w-text-color, #111827);
}
</style>
