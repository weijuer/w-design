import type { RouteRecordRaw } from 'vue-router'

export interface AppRouteMeta {
  title: string
  icon?: string
  group?: string
  order?: number
  hidden?: boolean
  badge?: number
}

export type AppRoute = Omit<RouteRecordRaw, 'meta'> & {
  meta?: AppRouteMeta
  children?: AppRoute[]
}

export const routes: AppRoute[] = [
  {
    path: '/',
    component: () => import('@/layouts/AdminLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/media/OverviewDashboardPage.vue'),
        meta: { title: 'menu.dashboard', icon: 'bar-chart', group: 'overview', order: 1 }
      },
      {
        path: 'analytics',
        name: 'Analytics',
        component: () => import('@/views/media/MediaAnalyticsPage.vue'),
        meta: { title: 'menu.analytics', icon: 'trending-up', group: 'overview', order: 2 }
      },
      {
        path: 'intel',
        name: 'Intel',
        redirect: '/hotspots',
        meta: { title: 'menu.intel', icon: 'compass', group: 'creation', order: 1, badge: 7 },
        children: [
          {
            path: '/hotspots',
            name: 'Hotspots',
            component: () => import('@/views/media/HotspotRadarPage.vue'),
            meta: { title: 'menu.hotspots', icon: 'fire' }
          },
          {
            path: '/collector',
            name: 'Collector',
            component: () => import('@/views/media/ContentCollectorPage.vue'),
            meta: { title: 'menu.collector', icon: 'folder' }
          },
          {
            path: '/viral-breakdown',
            name: 'ViralBreakdown',
            component: () => import('@/views/media/ViralBreakdownPage.vue'),
            meta: { title: 'menu.viralBreakdown', icon: 'star' }
          }
        ]
      },
      {
        path: 'studio',
        name: 'Studio',
        component: () => import('@/views/media/AiStudioPage.vue'),
        meta: { title: 'menu.studio', icon: 'edit', group: 'creation', order: 2 }
      },
      {
        path: 'content-workflow',
        name: 'ContentWorkflow',
        component: () => import('@/views/media/ContentWorkflowPage.vue'),
        meta: { title: 'menu.contentWorkflow', icon: 'edit', group: 'creation', order: 3 }
      },
      {
        path: 'publish-history',
        name: 'PublishHistory',
        component: () => import('@/views/media/PublishHistoryPage.vue'),
        meta: { title: 'menu.publishHistory', icon: 'clock', group: 'distribution', order: 1 }
      },
      {
        path: 'accounts',
        name: 'Accounts',
        component: () => import('@/views/media/AccountMatrixPage.vue'),
        meta: { title: 'menu.accounts', icon: 'users', group: 'distribution', order: 2 }
      },
      {
        path: 'interactions',
        name: 'Interactions',
        component: () => import('@/views/media/InteractionsPage.vue'),
        meta: {
          title: 'menu.interactions',
          icon: 'message',
          group: 'distribution',
          order: 3,
          badge: 5
        }
      },
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('@/views/media/SystemSettingsPage.vue'),
        meta: { title: 'menu.settings', icon: 'setting', group: 'system', order: 1 }
      },
      {
        path: 'profile',
        name: 'SystemProfile',
        component: () => import('@/views/system/ProfilePage.vue'),
        meta: { title: 'menu.profile', icon: 'user', hidden: true }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: '404', hidden: true } as AppRouteMeta
  }
]
