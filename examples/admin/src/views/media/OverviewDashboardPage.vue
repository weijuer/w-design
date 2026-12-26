<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  WAlert,
  WBanner,
  WButton,
  WCard,
  WChip,
  WCountdown,
  WMarquee,
  WProgress,
  WSegmented,
  WSparkline,
  WStatistic,
  WTable,
  WTimeline,
  WTimelineItem
} from 'w-design-vue'
import { platformMap, platforms, trendSeries, type PlatformKey } from '@/mock/media'
import { useMediaStore } from '@/stores/media'

defineOptions({ name: 'OverviewDashboardPage' })

const router = useRouter()
const mediaStore = useMediaStore()

const range = ref<'7d' | '30d' | '90d'>('7d')
const regionFilter = ref<'全部' | '国内' | '海外'>('全部')

const totalFollowers = computed(() =>
  mediaStore.accounts.reduce((sum, acc) => sum + acc.followers, 0)
)
const totalDailyViews = computed(() => platforms.reduce((sum, p) => sum + p.dailyViews, 0))
const filteredPlatforms = computed(() =>
  regionFilter.value === '全部' ? platforms : platforms.filter(p => p.region === regionFilter.value)
)

const currentTrend = computed(() => trendSeries[range.value])
const maxTrendVal = computed(() => Math.max(...currentTrend.value.values))

const nextGoldenSlot = Date.now() + 3 * 60 * 60 * 1000 + 24 * 60 * 1000

const expiredAccountsCount = computed(
  () => mediaStore.accounts.filter(a => a.authStatus !== 'authorized').length
)

const recentColumns = [
  { key: 'title', label: '内容标题', name: '内容标题', width: '260px' },
  {
    key: 'platforms',
    label: '分发矩阵',
    name: '分发矩阵',
    width: '200px',
    scopedSlot: 'platforms'
  },
  { key: 'views', label: '阅读/播放', name: '阅读/播放', width: '110px', scopedSlot: 'views' },
  { key: 'newFollowers', label: '净涨粉', name: '净涨粉', width: '90px', scopedSlot: 'followers' },
  { key: 'status', label: '状态', name: '状态', width: '100px', scopedSlot: 'status' }
]

const statusMeta: Record<
  string,
  { label: string; type: 'success' | 'primary' | 'warning' | 'danger' }
> = {
  published: { label: '已发布', type: 'success' },
  scheduled: { label: '定时待发', type: 'primary' },
  reviewing: { label: '审核中', type: 'warning' },
  failed: { label: '发送失败', type: 'danger' }
}

const getPlatformLabel = (key: PlatformKey) => platformMap[key]?.shortName || key
const getPlatformType = (key: PlatformKey) => platformMap[key]?.chipType || 'info'
</script>

<template>
  <div class="media-page">
    <WBanner
      type="primary"
      icon="sparkles"
      title="AI 选题雷达已更新"
      description="过去 1 小时内全网新增 7 个高飙升话题，推荐优先切入「AI Agent 个人工作流」。"
    >
      <template #action>
        <WButton size="small" type="primary" @click="router.push('/hotspots')">立即查看</WButton>
      </template>
    </WBanner>

    <WMarquee :duration="26" pause-on-hover>
      <WChip
        v-for="spot in mediaStore.hotspots"
        :key="spot.id"
        :type="spot.tag === '爆' ? 'danger' : spot.tag === '飙升' ? 'warning' : 'primary'"
        flat
        style="cursor: pointer"
        @click="router.push('/hotspots')"
      >
        {{ spot.tag }} · {{ spot.title }}（{{ spot.surge }}）
      </WChip>
    </WMarquee>

    <div class="hero-banner">
      <div class="hero-banner__left">
        <div class="hero-banner__eyebrow">W.MEDIA STUDIO · 超级自媒体运营中台</div>
        <h2 class="hero-banner__title">全网 7 大内容矩阵实时协同中</h2>
        <p class="hero-banner__desc">
          覆盖微信公众号、小红书、抖音、视频号、Instagram、YouTube 与
          X，一站式完成热点追踪、爆款拆解与跨平台分发。
        </p>
        <div class="hero-banner__actions">
          <WButton type="primary" @click="router.push('/hotspots')">探索今日实时热点</WButton>
          <WButton glass @click="router.push('/viral-breakdown')">查看爆款拆解模板</WButton>
        </div>
      </div>
      <div class="hero-banner__countdown">
        <span class="countdown-label">距晚间 20:00 黄金流量窗口</span>
        <WCountdown :value="nextGoldenSlot" format="HH:mm:ss" />
        <span class="countdown-sub">
          待发排期：{{ mediaStore.publishHistory.filter(i => i.status === 'scheduled').length }} 篇
        </span>
      </div>
    </div>

    <WAlert
      v-if="expiredAccountsCount > 0"
      type="warning"
      title="矩阵账号授权提醒"
      :description="`当前有 ${expiredAccountsCount} 个海外平台账号（YouTube / X）授权即将到期或已失效，可能影响定时自动分发。`"
      closable
    >
      <template #action>
        <WButton size="small" type="warning" @click="router.push('/accounts')">立即处理</WButton>
      </template>
    </WAlert>

    <div class="media-kpi-grid">
      <WCard glass hoverable>
        <div class="kpi-top">
          <span class="kpi-badge kpi-badge--primary">矩阵总粉丝</span>
          <WChip type="success" size="small" flat>+12.4%</WChip>
        </div>
        <WStatistic :value="totalFollowers" />
        <WSparkline
          :data="[98, 104, 109, 114, 119, 124, 128]"
          type="area"
          color="primary"
          :height="36"
        />
      </WCard>

      <WCard glass hoverable>
        <div class="kpi-top">
          <span class="kpi-badge kpi-badge--success">日均全网曝光</span>
          <WChip type="success" size="small" flat>+18.7%</WChip>
        </div>
        <WStatistic :value="totalDailyViews" />
        <WSparkline
          :data="[112, 126, 118, 145, 160, 174, 182]"
          type="area"
          color="success"
          :height="36"
        />
      </WCard>

      <WCard glass hoverable>
        <div class="kpi-top">
          <span class="kpi-badge kpi-badge--warning">爆款率（近30日）</span>
          <WChip type="primary" size="small" flat>行业前 5%</WChip>
        </div>
        <WStatistic :value="28.6" :precision="1" suffix="%" />
        <WSparkline :data="[18, 22, 20, 24, 27, 25, 29]" type="bar" color="warning" :height="36" />
      </WCard>

      <WCard glass hoverable>
        <div class="kpi-top">
          <span class="kpi-badge kpi-badge--danger">本月内容变现</span>
          <WChip type="success" size="small" flat>+24.1%</WChip>
        </div>
        <WStatistic :value="186420" prefix="¥" />
        <WSparkline
          :data="[110, 125, 132, 148, 162, 175, 186]"
          type="area"
          color="danger"
          :height="36"
        />
      </WCard>
    </div>

    <WCard>
      <template #header>
        <div class="media-toolbar">
          <div>
            <strong>各平台矩阵实时健康度</strong>
            <span class="card-sub">粉丝体量、日均阅读与爆款产出率</span>
          </div>
          <WSegmented v-model="regionFilter" :options="['全部', '国内', '海外']" size="small" />
        </div>
      </template>
      <div class="platform-cards-grid">
        <div
          v-for="p in filteredPlatforms"
          :key="p.key"
          class="platform-card"
          @click="router.push('/accounts')"
        >
          <div class="platform-card__head">
            <span class="platform-pill" :style="{ background: p.bg, color: p.color }">
              <span class="platform-dot" :style="{ background: p.color }" />
              {{ p.name }}
            </span>
            <WChip
              :type="
                p.status === 'normal' ? 'success' : p.status === 'warning' ? 'warning' : 'danger'
              "
              size="small"
              flat
            >
              {{ p.status === 'normal' ? '健康' : p.status === 'warning' ? '临期' : '待续期' }}
            </WChip>
          </div>
          <div class="platform-card__account">{{ p.accountName }}</div>
          <div class="platform-card__metrics">
            <div>
              <div class="metric-val">{{ (p.followers / 10000).toFixed(1) }}w</div>
              <div class="metric-lbl">粉丝量</div>
            </div>
            <div>
              <div class="metric-val">{{ (p.dailyViews / 10000).toFixed(1) }}w</div>
              <div class="metric-lbl">日均曝光</div>
            </div>
            <div>
              <div class="metric-val text-up">+{{ p.growthRate }}%</div>
              <div class="metric-lbl">周增长</div>
            </div>
          </div>
          <div class="platform-card__bar">
            <span>爆款率 {{ p.viralRate }}%</span>
            <WProgress :percent="p.viralRate * 2" :show-text="false" size="small" />
          </div>
        </div>
      </div>
    </WCard>

    <div class="media-grid-asymmetric">
      <WCard>
        <template #header>
          <div class="media-toolbar">
            <div>
              <strong>全网阅读与播放趋势（单位：千次）</strong>
            </div>
            <WSegmented
              v-model="range"
              :options="[
                { label: '近7天', value: '7d' },
                { label: '近30天', value: '30d' },
                { label: '近90天', value: '90d' }
              ]"
              size="small"
            />
          </div>
        </template>
        <div class="trend-chart">
          <div
            v-for="(val, idx) in currentTrend.values"
            :key="currentTrend.labels[idx]"
            class="trend-col"
          >
            <div class="trend-val">{{ val }}k</div>
            <div class="trend-bar-wrap">
              <div
                class="trend-bar"
                :style="{ height: `${Math.max(12, Math.round((val / maxTrendVal) * 100))}%` }"
              />
            </div>
            <div class="trend-label">{{ currentTrend.labels[idx] }}</div>
          </div>
        </div>
      </WCard>

      <WCard>
        <template #header>
          <div class="media-toolbar">
            <strong>今日热点与灵感动态</strong>
            <WButton size="small" @click="router.push('/hotspots')">全部热点</WButton>
          </div>
        </template>
        <WTimeline>
          <WTimelineItem
            v-for="spot in mediaStore.hotspots.slice(0, 4)"
            :key="spot.id"
            :type="spot.tag === '爆' ? 'danger' : spot.tag === '飙升' ? 'warning' : 'primary'"
            :timestamp="`${getPlatformLabel(spot.platform)} · 热度 ${spot.heatText} (${spot.surge})`"
          >
            <div class="timeline-spot-title" @click="router.push('/hotspots')">
              {{ spot.title }}
            </div>
          </WTimelineItem>
        </WTimeline>
      </WCard>
    </div>

    <WCard>
      <template #header>
        <div class="media-toolbar">
          <strong>近期跨平台分发记录</strong>
          <WButton size="small" @click="router.push('/publish-history')">查看全部发布历史</WButton>
        </div>
      </template>
      <WTable
        :columns="recentColumns"
        :rows="mediaStore.publishHistory.slice(0, 5)"
        striped
        hoverable
      >
        <template #platforms="{ row }">
          <div class="platform-tags-row">
            <WChip
              v-for="pk in row.platforms"
              :key="pk"
              :type="getPlatformType(pk)"
              size="small"
              flat
            >
              {{ getPlatformLabel(pk) }}
            </WChip>
          </div>
        </template>
        <template #views="{ row }">
          <span>{{ row.views > 0 ? row.views.toLocaleString() : '-' }}</span>
        </template>
        <template #followers="{ row }">
          <span class="text-up">{{ row.newFollowers > 0 ? `+${row.newFollowers}` : '-' }}</span>
        </template>
        <template #status="{ row }">
          <WChip :type="statusMeta[row.status].type" size="small" flat>
            {{ statusMeta[row.status].label }}
          </WChip>
        </template>
      </WTable>
    </WCard>
  </div>
</template>

<style scoped>
.hero-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  padding: 24px 28px;
  border-radius: 16px;
  background: linear-gradient(135deg, var(--color-primary, #4827ec) 0%, #6d28d9 55%, #ec4899 100%);
  color: #ffffff;
  box-shadow: 0 12px 30px rgba(72, 39, 236, 0.22);
}

.hero-banner__eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  opacity: 0.85;
  margin-bottom: 6px;
}

.hero-banner__title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
}

.hero-banner__desc {
  margin: 8px 0 16px;
  font-size: 13px;
  opacity: 0.88;
  max-width: 620px;
  line-height: 1.6;
}

.hero-banner__actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.hero-banner__countdown {
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 14px;
  padding: 16px 20px;
  min-width: 220px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.countdown-label {
  font-size: 12px;
  opacity: 0.9;
}

.countdown-sub {
  font-size: 12px;
  opacity: 0.85;
}

.kpi-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.kpi-badge {
  font-size: 12px;
  font-weight: 600;
  color: var(--w-text-secondary, #6b7280);
}

.card-sub {
  margin-left: 10px;
  font-size: 12px;
  color: var(--w-text-secondary, #6b7280);
  font-weight: 400;
}

.platform-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 14px;
}

.platform-card {
  padding: 14px;
  border-radius: 12px;
  border: 1px solid var(--w-border-color, #e5e7eb);
  background: var(--w-bg-color, #ffffff);
  cursor: pointer;
  transition:
    transform 0.2s,
    border-color 0.2s,
    box-shadow 0.2s;
}

.platform-card:hover {
  transform: translateY(-2px);
  border-color: var(--color-primary, #4827ec);
  box-shadow: 0 8px 20px rgba(72, 39, 236, 0.08);
}

.platform-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.platform-card__account {
  margin: 10px 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: var(--w-text-color, #111827);
}

.platform-card__metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 12px;
}

.metric-val {
  font-size: 15px;
  font-weight: 700;
  color: var(--w-text-color, #111827);
}

.metric-lbl {
  font-size: 11px;
  color: var(--w-text-secondary, #6b7280);
}

.text-up {
  color: #10b981;
  font-weight: 600;
}

.platform-card__bar {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 11px;
  color: var(--w-text-secondary, #6b7280);
}

.trend-chart {
  height: 220px;
  display: flex;
  align-items: flex-end;
  gap: 12px;
  padding-top: 12px;
}

.trend-col {
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.trend-val {
  font-size: 11px;
  color: var(--w-text-secondary, #6b7280);
}

.trend-bar-wrap {
  flex: 1;
  width: 100%;
  max-width: 38px;
  background: var(--w-fill-light, #f3f4f6);
  border-radius: 8px;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
}

.trend-bar {
  width: 100%;
  border-radius: 8px 8px 0 0;
  background: linear-gradient(180deg, var(--color-primary, #4827ec) 0%, #8b5cf6 100%);
  transition: height 0.35s ease;
}

.trend-label {
  font-size: 11px;
  color: var(--w-text-secondary, #6b7280);
}

.timeline-spot-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--w-text-color, #111827);
  cursor: pointer;
}

.timeline-spot-title:hover {
  color: var(--color-primary, #4827ec);
}

.platform-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
</style>
