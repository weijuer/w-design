<script setup lang="ts">
import { ref } from 'vue'
import { WCard, WChip, WIcon, WTable } from 'w-design-vue'

defineOptions({ name: 'AnalyticsPage' })

const channels = [
  { name: '直接访问', value: 42, color: 'bg-blue-500' },
  { name: '搜索引擎', value: 28, color: 'bg-green-500' },
  { name: '社交媒体', value: 18, color: 'bg-purple-500' },
  { name: '外部链接', value: 8, color: 'bg-orange-500' },
  { name: '其他', value: 4, color: 'bg-gray-400' }
]

const pages = [
  { path: '/dashboard', views: 12456, duration: '2m 34s', bounce: 23 },
  { path: '/orders', views: 8234, duration: '3m 12s', bounce: 18 },
  { path: '/products', views: 6521, duration: '1m 58s', bounce: 31 },
  { path: '/users', views: 4312, duration: '2m 05s', bounce: 27 },
  { path: '/analytics', views: 3876, duration: '4m 22s', bounce: 12 }
]

const devices = [
  { name: '桌面端', value: 62, icon: 'monitor' },
  { name: '移动端', value: 33, icon: 'mobile' },
  { name: '平板', value: 5, icon: 'tablet' }
]

const pageColumns = [
  { key: 'path', label: '页面', name: '页面', width: '180px', scopedSlot: 'path' },
  { key: 'views', label: '浏览量', name: '浏览量', width: '120px' },
  { key: 'duration', label: '停留时长', name: '停留时长', width: '120px' },
  { key: 'bounce', label: '跳出率', name: '跳出率', width: '100px', scopedSlot: 'bounce' }
]

const trend = ref<number[]>([120, 180, 150, 220, 260, 240, 310, 290, 360, 340, 410, 390, 450, 430])
const maxT = Math.max(...trend.value)
</script>

<template>
  <div class="space-y-4">
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <WCard
        v-for="s in [
          { title: '总访客', value: '24,589', icon: 'user', bg: 'bg-blue-500', trend: 12.5 },
          { title: '页面浏览', value: '89,234', icon: 'eye', bg: 'bg-green-500', trend: 8.3 },
          { title: '平均时长', value: '2:45', icon: 'clock', bg: 'bg-orange-500', trend: -2.1 },
          { title: '跳出率', value: '24.8%', icon: 'exit', bg: 'bg-red-500', trend: -5.4 }
        ]"
        :key="s.title"
        class="rounded-xl border-0 shadow-sm"
      >
        <div class="flex items-start justify-between">
          <div>
            <div class="text-sm text-gray-500">{{ s.title }}</div>
            <div class="text-2xl font-bold text-gray-800 dark:text-gray-100 mt-1">
              {{ s.value }}
            </div>
            <div class="text-xs mt-1" :class="s.trend > 0 ? 'text-green-500' : 'text-red-500'">
              {{ s.trend > 0 ? '↑' : '↓' }} {{ Math.abs(s.trend) }}%
            </div>
          </div>
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center text-white"
            :class="s.bg"
          >
            <WIcon :name="s.icon" class="text-lg" />
          </div>
        </div>
      </WCard>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <WCard class="rounded-xl border-0 shadow-sm lg:col-span-2">
        <template #header>
          <h3 class="font-semibold">访问趋势（近 14 天）</h3>
        </template>
        <div class="h-48 flex items-end gap-1.5 pt-4">
          <div
            v-for="(v, i) in trend"
            :key="i"
            class="flex-1 rounded-t bg-gradient-to-t from-indigo-500 to-blue-400 hover:opacity-80 transition-opacity"
            :style="{ height: (v / maxT) * 100 + '%' }"
            :title="String(v)"
          />
        </div>
      </WCard>

      <WCard class="rounded-xl border-0 shadow-sm">
        <template #header>
          <h3 class="font-semibold">流量来源</h3>
        </template>
        <div class="space-y-3">
          <div v-for="c in channels" :key="c.name">
            <div class="flex items-center justify-between text-sm mb-1">
              <span>{{ c.name }}</span>
              <span class="text-gray-500">{{ c.value }}%</span>
            </div>
            <div class="h-2 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
              <div class="h-full rounded-full" :class="c.color" :style="{ width: c.value + '%' }" />
            </div>
          </div>
        </div>
      </WCard>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <WCard class="rounded-xl border-0 shadow-sm">
        <template #header><h3 class="font-semibold">设备分布</h3></template>
        <div class="space-y-3">
          <div
            v-for="d in devices"
            :key="d.name"
            class="flex items-center gap-3 p-3 rounded-lg border border-gray-100 dark:border-gray-800"
          >
            <WIcon :name="d.icon" class="text-2xl text-gray-400 w-8" />
            <div class="flex-1">
              <div class="flex items-center justify-between text-sm">
                <span>{{ d.name }}</span>
                <span class="font-medium">{{ d.value }}%</span>
              </div>
              <div class="h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden mt-1">
                <div class="h-full bg-blue-500 rounded-full" :style="{ width: d.value + '%' }" />
              </div>
            </div>
          </div>
        </div>
      </WCard>

      <WCard class="rounded-xl border-0 shadow-sm lg:col-span-2">
        <template #header><h3 class="font-semibold">热门页面</h3></template>
        <WTable :columns="pageColumns" :rows="pages" striped>
          <template #path="{ row }">
            <code class="text-blue-500 text-xs">{{ row.path }}</code>
          </template>
          <template #bounce="{ row }">
            <WChip :type="row.bounce > 25 ? 'warning' : 'success'" size="small" flat>
              {{ row.bounce }}%
            </WChip>
          </template>
        </WTable>
      </WCard>
    </div>
  </div>
</template>
