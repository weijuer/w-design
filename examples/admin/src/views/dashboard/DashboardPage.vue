<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { WAvatar, WCard, WChip, WIcon, WProgress, WTable } from 'w-design-vue'
import { dashboardKpi, activityList, heroItems } from '@/mock/data'
import { teamMembers } from '@/mock/users'

defineOptions({ name: 'DashboardPage' })

const trendData = ref<number[]>([32, 45, 38, 52, 65, 58, 72, 68, 82, 78, 90, 88])

const maxTrend = computed(() => Math.max(...trendData.value))

const teamMemberList = ref(teamMembers)

const teamColumns = [
  { key: 'name', label: '成员', name: '成员', width: '200px', scopedSlot: 'member' },
  { key: 'role', label: '角色', name: '角色', width: '100px', scopedSlot: 'role' },
  { key: 'online', label: '状态', name: '状态', width: '120px', scopedSlot: 'status' },
  { key: 'progress', label: '进度', name: '进度', width: '160px', scopedSlot: 'progress' }
]

onMounted(() => {
  let v = 32
  void setInterval(() => {
    v += Math.floor(Math.random() * 10 - 3)
    if (v < 20) v = 20
    if (v > 100) v = 100
    trendData.value = [...trendData.value.slice(1), v]
  }, 2000)
})

const activityIconMap: Record<string, string> = {
  order: 'shopping-cart',
  user: 'user',
  money: 'money',
  msg: 'message',
  chart: 'chart-bar'
}
const activityBgMap: Record<string, string> = {
  order: 'bg-blue-500',
  user: 'bg-green-500',
  money: 'bg-orange-500',
  msg: 'bg-purple-500',
  chart: 'bg-cyan-500'
}
</script>

<template>
  <div class="space-y-5">
    <div
      class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-6 md:p-8 text-white shadow-lg"
    >
      <div class="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
      <div class="absolute bottom-0 right-20 w-28 h-28 rounded-full bg-white/10 blur-xl" />
      <div class="relative z-10">
        <div class="flex items-center gap-2 text-white/80 text-xs mb-2">
          <WIcon name="sun" class="text-base" />
          <span>Good afternoon, Admin 👋</span>
        </div>
        <h1 class="text-2xl md:text-3xl font-bold mb-2">欢迎回来，继续你的精彩工作</h1>
        <p class="text-white/70 text-sm mb-6 max-w-xl">
          今天有
          <span class="text-white font-semibold">23</span>
          个新订单，
          <span class="text-white font-semibold">8</span>
          条待处理消息，
          <span class="text-white font-semibold">5</span>
          个系统通知。
        </p>
        <div class="flex flex-wrap gap-3">
          <button
            v-for="hero in heroItems"
            :key="hero.text"
            class="px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all"
            :class="
              hero.primary
                ? 'bg-white text-blue-600 hover:bg-white/90'
                : 'bg-white/20 backdrop-blur text-white hover:bg-white/30 border border-white/30'
            "
          >
            <WIcon :name="hero.icon" class="text-sm" />
            {{ hero.text }}
          </button>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <WCard
        v-for="kpi in dashboardKpi"
        :key="kpi.title"
        class="rounded-xl border-0 shadow-sm hover:shadow-md transition-shadow"
        :padding="false"
      >
        <div class="p-5">
          <div class="flex items-start justify-between mb-3">
            <div
              class="w-10 h-10 rounded-lg flex items-center justify-center text-white"
              :class="kpi.iconBg"
            >
              <WIcon :name="kpi.icon" class="text-lg" />
            </div>
            <WChip :type="kpi.trendType" size="small" flat class="rounded-full text-xs !px-2">
              <WIcon :name="kpi.trend > 0 ? 'arrow-up' : 'arrow-down'" class="text-xs mr-0.5" />
              {{ Math.abs(kpi.trend) }}%
            </WChip>
          </div>
          <div class="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-1">
            {{ kpi.value }}
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-400">{{ kpi.title }}</div>
          <div class="mt-3 h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
            <div
              class="h-full rounded-full transition-all"
              :class="kpi.barBg"
              :style="{ width: kpi.progress + '%' }"
            />
          </div>
        </div>
      </WCard>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <WCard class="rounded-xl border-0 shadow-sm lg:col-span-2">
        <template #header>
          <div class="flex items-center justify-between">
            <div>
              <h3 class="font-semibold text-gray-800 dark:text-gray-100">销售趋势</h3>
              <p class="text-xs text-gray-500 mt-0.5">最近 12 个月销售数据</p>
            </div>
            <div class="flex gap-1">
              <button
                v-for="t in ['周', '月', '季']"
                :key="t"
                class="px-3 py-1 text-xs rounded-md transition-colors"
                :class="
                  t === '月'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 hover:bg-gray-200'
                "
              >
                {{ t }}
              </button>
            </div>
          </div>
        </template>
        <div class="h-56 flex items-end gap-2 pt-4">
          <div v-for="(v, i) in trendData" :key="i" class="flex-1 flex flex-col items-center gap-1">
            <div
              class="w-full rounded-t-md bg-gradient-to-t from-blue-500 to-indigo-400 transition-all duration-500 hover:from-blue-600 hover:to-indigo-500"
              :style="{ height: (v / maxTrend) * 100 + '%' }"
              :title="v + 'k'"
            />
            <span class="text-[10px] text-gray-400">{{ i + 1 }}月</span>
          </div>
        </div>
      </WCard>

      <WCard class="rounded-xl border-0 shadow-sm">
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="font-semibold text-gray-800 dark:text-gray-100">最近活动</h3>
            <button class="text-xs text-blue-500 hover:text-blue-600">查看全部</button>
          </div>
        </template>
        <div class="space-y-4">
          <div v-for="item in activityList" :key="item.id" class="flex items-start gap-3 relative">
            <div
              class="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0"
              :class="activityBgMap[item.type]"
            >
              <WIcon :name="activityIconMap[item.type]" class="text-xs" />
            </div>
            <div
              class="flex-1 min-w-0 pb-4 border-b border-dashed border-gray-100 dark:border-gray-800 last:border-0 last:pb-0"
            >
              <div class="text-sm text-gray-800 dark:text-gray-100">{{ item.content }}</div>
              <div class="text-xs text-gray-400 mt-0.5">{{ item.time }}</div>
            </div>
          </div>
        </div>
      </WCard>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <WCard class="rounded-xl border-0 shadow-sm lg:col-span-2">
        <template #header>
          <div class="flex items-center justify-between">
            <h3 class="font-semibold text-gray-800 dark:text-gray-100">团队成员</h3>
            <button class="text-xs text-blue-500 hover:text-blue-600 flex items-center gap-1">
              <WIcon name="plus" class="text-xs" />
              邀请成员
            </button>
          </div>
        </template>
        <WTable :columns="teamColumns" :rows="teamMemberList" :striped="false" hoverable>
          <template #member="{ row }">
            <div class="flex items-center gap-2">
              <WAvatar :src="row.avatar" :alt="row.name" :size="32" />
              <div>
                <div class="text-sm font-medium text-gray-800 dark:text-gray-100">
                  {{ row.name }}
                </div>
                <div class="text-xs text-gray-500">{{ row.email }}</div>
              </div>
            </div>
          </template>
          <template #role="{ row }">
            <WChip
              :type="
                row.role === 'Admin' ? 'danger' : row.role === 'Editor' ? 'primary' : 'success'
              "
              size="small"
              flat
            >
              {{ row.role }}
            </WChip>
          </template>
          <template #status="{ row }">
            <div class="flex items-center gap-2">
              <span
                class="w-1.5 h-1.5 rounded-full"
                :class="row.online ? 'bg-green-500' : 'bg-gray-300'"
              />
              <span class="text-xs" :class="row.online ? 'text-green-600' : 'text-gray-500'">
                {{ row.online ? '在线' : '离线' }}
              </span>
            </div>
          </template>
          <template #progress="{ row }">
            <WProgress
              :percent="row.progress"
              :stroke-color="
                row.progress > 70 ? '#10b981' : row.progress > 40 ? '#3b82f6' : '#f59e0b'
              "
              :show-text="false"
              :stroke-width="6"
            />
          </template>
        </WTable>
      </WCard>

      <WCard class="rounded-xl border-0 shadow-sm">
        <template #header>
          <h3 class="font-semibold text-gray-800 dark:text-gray-100">快捷操作</h3>
        </template>
        <div class="grid grid-cols-3 gap-3">
          <button
            v-for="a in [
              { icon: 'plus', text: '新建', bg: 'bg-blue-50 text-blue-500 hover:bg-blue-100' },
              { icon: 'upload', text: '上传', bg: 'bg-green-50 text-green-500 hover:bg-green-100' },
              {
                icon: 'download',
                text: '下载',
                bg: 'bg-orange-50 text-orange-500 hover:bg-orange-100'
              },
              {
                icon: 'edit',
                text: '编辑',
                bg: 'bg-purple-50 text-purple-500 hover:bg-purple-100'
              },
              { icon: 'share', text: '分享', bg: 'bg-cyan-50 text-cyan-500 hover:bg-cyan-100' },
              { icon: 'trash', text: '删除', bg: 'bg-red-50 text-red-500 hover:bg-red-100' }
            ]"
            :key="a.text"
            class="aspect-square rounded-xl flex flex-col items-center justify-center gap-1 transition-colors"
            :class="a.bg"
          >
            <WIcon :name="a.icon" class="text-xl" />
            <span class="text-xs font-medium">{{ a.text }}</span>
          </button>
        </div>
      </WCard>
    </div>
  </div>
</template>
