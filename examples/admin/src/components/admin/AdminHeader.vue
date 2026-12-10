<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import {
  type CommandItem,
  WBadge,
  WButton,
  WChip,
  WCommand,
  WDropdown,
  WDropdownItem,
  WIcon,
  WKbd,
  WPopover,
  WTooltip,
  WUser
} from 'w-design-vue'
import { useAppStore } from '@/stores/app'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const appStore = useAppStore()

const commandOpen = ref(false)

const commandItems: CommandItem[] = [
  {
    id: 'dashboard',
    title: '数据总览',
    desc: '查看 7 大平台矩阵实时核心指标',
    tag: '总览',
    icon: 'bar-chart',
    shortcut: 'G D'
  },
  {
    id: 'analytics',
    title: '跨平台归因分析',
    desc: '流量漏斗、受众画像与变现归因',
    tag: '分析',
    icon: 'trending-up',
    shortcut: 'G A'
  },
  {
    id: 'hotspots',
    title: '实时热点雷达',
    desc: '全网热榜飙升话题与借势拆解',
    tag: '热点',
    icon: 'fire',
    shortcut: 'G H'
  },
  {
    id: 'collector',
    title: '内容搜集与灵感库',
    desc: '链接采集、标签归档与二创排期',
    tag: '搜集',
    icon: 'folder',
    shortcut: 'G C'
  },
  {
    id: 'viral-breakdown',
    title: '热门爆款拆解',
    desc: '10w+ 拉片级标题公式与脚本模板',
    tag: '拆解',
    icon: 'star',
    shortcut: 'G V'
  },
  {
    id: 'studio',
    title: 'AI 创作工作台',
    desc: '一稿多端智能改写与实时预览',
    tag: '创作',
    icon: 'sparkles',
    shortcut: 'G S'
  },
  {
    id: 'content-workflow',
    title: '内容生产看板',
    desc: '追踪从选题、创作到审核与发布的内容任务',
    tag: '创作',
    icon: 'edit',
    shortcut: 'G W'
  },
  {
    id: 'publish-history',
    title: '发布历史与排期',
    desc: '多端分发记录、日历排期与失败重试',
    tag: '分发',
    icon: 'clock',
    shortcut: 'G P'
  },
  {
    id: 'accounts',
    title: '账号矩阵管理',
    desc: '管理公众号/小红书/抖音/INS 等授权',
    tag: '矩阵',
    icon: 'users',
    shortcut: 'G M'
  },
  {
    id: 'interactions',
    title: '评论与私信聚合',
    desc: '跨平台粉丝互动与快捷回复',
    tag: '互动',
    icon: 'message',
    shortcut: 'G I'
  },
  {
    id: 'settings',
    title: '平台设置',
    desc: '暗黑模式、主题色板与安全水印',
    tag: '设置',
    icon: 'setting',
    shortcut: 'G ,'
  }
]

const pageTitle = computed(() => {
  const title = route.meta?.title as string
  if (title && title.startsWith('menu.')) return t(title)
  if (title) return title
  return (route.name as string) || '数据总览'
})

const onCommandSelect = (item: CommandItem) => {
  router.push(`/${item.id}`)
}

const onKeydown = (e: KeyboardEvent) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    commandOpen.value = !commandOpen.value
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

const notifications = [
  { id: 1, title: '小红书笔记突破 18.4w 曝光', time: '4分钟前', level: 'success' },
  { id: 2, title: 'X (@wmedia_ai) OAuth 授权已过期', time: '22分钟前', level: 'danger' },
  { id: 3, title: '20:00 晚间黄金窗口有 2 篇内容待发', time: '1小时前', level: 'primary' }
]
</script>

<template>
  <header class="admin-header">
    <div class="admin-header__left">
      <button
        v-if="appStore.isMobile"
        class="header-icon-btn"
        aria-label="打开导航"
        @click="appStore.mobileMenuOpen = true"
      >
        <WIcon name="menu" />
      </button>
      <button
        v-else
        class="header-icon-btn"
        aria-label="折叠导航"
        @click="appStore.toggleCollapse()"
      >
        <WIcon :name="appStore.asideCollapsed ? 'chevron-right' : 'chevron-left'" />
      </button>
      <div class="header-title-wrap">
        <span class="header-title">{{ pageTitle }}</span>
        <span class="live-pulse">
          <span class="live-pulse__dot" />
          LIVE 同步中
        </span>
      </div>
    </div>

    <div class="admin-header__right">
      <button type="button" class="command-trigger" @click="commandOpen = true">
        <WIcon name="search" />
        <span class="command-trigger__text">快速跳转、搜热点或执行指令...</span>
        <span class="command-trigger__kbd">
          <WKbd>⌘</WKbd>
          <WKbd>K</WKbd>
        </span>
      </button>

      <WButton
        class="header-create-btn"
        type="primary"
        size="small"
        @click="router.push('/studio')"
      >
        + AI 创作
      </WButton>

      <WTooltip :content="t('header.toggleTheme')">
        <button class="header-icon-btn" @click="appStore.toggleDark()">
          <WIcon :name="appStore.isDark ? 'sun' : 'moon'" />
        </button>
      </WTooltip>

      <WPopover placement="bottom-end" width="300px">
        <button class="header-icon-btn" aria-label="通知中心" aria-haspopup="dialog">
          <WBadge :value="notifications.length" type="danger">
            <WIcon name="bell" />
          </WBadge>
        </button>
        <template #content>
          <div class="notif-panel">
            <div class="notif-panel__head">
              <strong>实时运营动态</strong>
              <WChip size="small" type="primary" flat>{{ notifications.length }} 条</WChip>
            </div>
            <div
              v-for="item in notifications"
              :key="item.id"
              class="notif-item"
              @click="router.push(item.level === 'danger' ? '/accounts' : '/publish-history')"
            >
              <div class="notif-item__title">{{ item.title }}</div>
              <div class="notif-item__time">{{ item.time }}</div>
            </div>
          </div>
        </template>
      </WPopover>

      <WDropdown placement="bottom-end" trigger="click">
        <button type="button" class="header-user" aria-label="打开用户菜单" aria-haspopup="menu">
          <WUser
            name="Luna"
            description="矩阵主理人"
            :avatar-props="{ status: 'online', size: 'small', bordered: true }"
          />
        </button>
        <template #dropdown>
          <WDropdownItem @click="router.push('/profile')">个人中心</WDropdownItem>
          <WDropdownItem @click="router.push('/accounts')">账号矩阵</WDropdownItem>
          <WDropdownItem @click="router.push('/settings')">工作台设置</WDropdownItem>
        </template>
      </WDropdown>
    </div>

    <WCommand v-model="commandOpen" :items="commandItems" @select="onCommandSelect" />
  </header>
</template>

<style scoped>
.admin-header {
  height: 58px;
  width: 100%;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: var(--w-glass-bg, rgba(255, 255, 255, 0.82));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--w-border-color, #e5e7eb);
  position: sticky;
  top: 0;
  z-index: 40;
}

.admin-header__left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1 1 auto;
  min-width: 0;
}

.header-title-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.header-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--w-text-color, #111827);
  white-space: nowrap;
}

.live-pulse {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
  white-space: nowrap;
}

.live-pulse__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.25);
}

.admin-header__right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 0 1 auto;
  min-width: 0;
}

.command-trigger {
  height: 34px;
  padding: 0 10px 0 12px;
  border-radius: 9px;
  border: 1px solid var(--w-border-color, #e5e7eb);
  background: var(--w-fill-light, #f4f5f9);
  color: var(--w-text-secondary, #6b7280);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.2s;
}

.command-trigger:hover {
  border-color: var(--color-primary, #4827ec);
}

.command-trigger__kbd {
  display: inline-flex;
  gap: 3px;
}

@media (max-width: 1080px) {
  .command-trigger {
    display: none;
  }
}

.header-icon-btn {
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--w-text-color, #374151);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.2s;
}

.header-icon-btn:hover {
  background: var(--w-hover-bg, #f3f4f6);
}

.header-icon-btn:focus-visible,
.command-trigger:focus-visible {
  outline: 2px solid var(--color-primary, #4827ec);
  outline-offset: 2px;
}

.header-user {
  cursor: pointer;
  padding: 4px 8px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: inherit;
  display: flex;
  align-items: center;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease;
}

.header-user:hover {
  background: var(--w-hover-bg, #f3f4f6);
  border-color: var(--w-border-color, #e5e7eb);
}

.header-user:focus-visible {
  outline: 2px solid var(--color-primary, #4827ec);
  outline-offset: 2px;
}

.notif-panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.notif-panel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--w-border-color, #e5e7eb);
}

.notif-item {
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;
}

.notif-item:hover {
  background: var(--w-hover-bg, #f3f4f6);
}

.notif-item__title {
  font-size: 13px;
  font-weight: 500;
  color: var(--w-text-color, #111827);
}

.notif-item__time {
  font-size: 11px;
  color: var(--w-text-secondary, #6b7280);
  margin-top: 2px;
}

@media (max-width: 760px) {
  .admin-header {
    padding-inline: 12px;
    gap: 8px;
  }

  .admin-header__left,
  .admin-header__right {
    gap: 6px;
  }

  .header-title-wrap {
    gap: 6px;
  }

  .header-title {
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 14px;
  }

  .live-pulse {
    display: none;
  }
}

@media (max-width: 520px) {
  .header-user {
    display: none;
  }

  .header-create-btn {
    display: none;
  }
}
</style>
