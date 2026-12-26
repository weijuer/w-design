<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  WAvatar,
  WButton,
  WCard,
  WChip,
  WForm,
  WFormItem,
  WHoverCard,
  WInput,
  WMessage,
  WModal,
  WPageHeader,
  WProgress,
  WSelect,
  WStatistic,
  WStatus,
  WSwitch,
  WTable
} from 'w-design-vue'
import { platformMap, platforms, type MediaAccount, type PlatformKey } from '@/mock/media'
import { useMediaStore } from '@/stores/media'

defineOptions({ name: 'AccountMatrixPage' })

const mediaStore = useMediaStore()

const regionFilter = ref<'all' | '国内' | '海外'>('all')
const bindModalVisible = ref(false)
const newAcc = ref({
  platform: 'xiaohongshu' as PlatformKey,
  accountName: '',
  handle: '',
  niche: '',
  operator: 'Luna'
})

const filteredAccounts = computed(() =>
  regionFilter.value === 'all'
    ? mediaStore.accounts
    : mediaStore.accounts.filter(acc => platformMap[acc.platform].region === regionFilter.value)
)

const authorizedCount = computed(
  () => mediaStore.accounts.filter(a => a.authStatus === 'authorized').length
)
const totalFollowers = computed(() => mediaStore.accounts.reduce((sum, a) => sum + a.followers, 0))

const authMeta: Record<
  MediaAccount['authStatus'],
  { label: string; type: 'success' | 'warning' | 'danger' }
> = {
  authorized: { label: '授权正常', type: 'success' },
  expiring: { label: '即将到期', type: 'warning' },
  expired: { label: '已失效', type: 'danger' }
}

const columns = [
  {
    key: 'accountName',
    label: '账号信息',
    name: '账号信息',
    width: '220px',
    scopedSlot: 'account'
  },
  { key: 'platform', label: '平台', name: '平台', width: '120px', scopedSlot: 'platform' },
  { key: 'niche', label: '垂直赛道', name: '垂直赛道', width: '150px' },
  { key: 'followers', label: '粉丝数', name: '粉丝数', width: '110px', scopedSlot: 'followers' },
  { key: 'quota', label: '今日配额', name: '今日配额', width: '140px', scopedSlot: 'quota' },
  { key: 'authStatus', label: '授权状态', name: '授权状态', width: '120px', scopedSlot: 'auth' },
  { key: 'autoSync', label: '自动同步', name: '自动同步', width: '100px', scopedSlot: 'sync' },
  { key: 'actions', label: '操作', name: '操作', width: '120px', scopedSlot: 'actions' }
]

const handleReauth = (row: MediaAccount) => {
  mediaStore.reauthorizeAccount(row.id)
  WMessage.success(`${row.accountName} 授权已续期至 2027-12-10`)
}

const handleBindSubmit = () => {
  if (!newAcc.value.accountName.trim() || !newAcc.value.handle.trim()) {
    WMessage.warning('请填写账号名称与账号 ID')
    return
  }
  mediaStore.addAccount({ ...newAcc.value })
  bindModalVisible.value = false
  newAcc.value = {
    platform: 'xiaohongshu',
    accountName: '',
    handle: '',
    niche: '',
    operator: 'Luna'
  }
  WMessage.success('新账号已接入矩阵中台')
}
</script>

<template>
  <div class="media-page">
    <WPageHeader
      title="多平台账号矩阵管理"
      subtitle="集中管理国内外主流自媒体平台 OAuth 授权、日更配额与自动同步开关。"
    >
      <template #tags>
        <WChip type="primary" size="small" flat>{{ mediaStore.accounts.length }} 个绑定账号</WChip>
      </template>
      <template #extra>
        <WButton type="primary" @click="bindModalVisible = true">+ 绑定平台账号</WButton>
      </template>
    </WPageHeader>

    <div class="media-grid-3">
      <WCard>
        <WStatistic title="矩阵总账号数" :value="mediaStore.accounts.length" suffix="个" />
      </WCard>
      <WCard>
        <WStatistic title="授权正常账号" :value="authorizedCount" suffix="个" />
      </WCard>
      <WCard>
        <WStatistic title="全网累计粉丝" :value="totalFollowers" />
      </WCard>
    </div>

    <WCard>
      <template #header>
        <div class="media-toolbar">
          <strong>矩阵账号列表</strong>
          <WSelect v-model="regionFilter" style="width: 140px">
            <option value="all">全部区域</option>
            <option value="国内">国内平台</option>
            <option value="海外">海外平台</option>
          </WSelect>
        </div>
      </template>

      <WTable :columns="columns" :rows="filteredAccounts" striped hoverable>
        <template #account="{ row }">
          <WHoverCard placement="right" width="260px">
            <template #trigger>
              <div class="account-cell">
                <WAvatar size="small">{{ row.accountName.charAt(0) }}</WAvatar>
                <div>
                  <div class="account-name">{{ row.accountName }}</div>
                  <div class="account-handle">{{ row.handle }} · 运营：{{ row.operator }}</div>
                </div>
              </div>
            </template>
            <div class="account-preview">
              <div class="account-preview__title">{{ row.accountName }}</div>
              <div class="account-preview__meta">
                {{ platformMap[row.platform as PlatformKey].name }} · {{ row.niche }}
              </div>
              <div class="account-preview__stats">
                <span>粉丝 {{ row.followers.toLocaleString() }}</span>
                <span>有效期 {{ row.expireAt }}</span>
              </div>
            </div>
          </WHoverCard>
        </template>

        <template #platform="{ row }">
          <span
            class="platform-pill"
            :style="{
              background: platformMap[row.platform as PlatformKey].bg,
              color: platformMap[row.platform as PlatformKey].color
            }"
          >
            {{ platformMap[row.platform as PlatformKey].name }}
          </span>
        </template>

        <template #followers="{ row }">
          <span>{{ row.followers.toLocaleString() }}</span>
        </template>

        <template #quota="{ row }">
          <div class="quota-cell">
            <span>{{ row.dailyQuotaUsed }} / {{ row.dailyQuotaTotal }}</span>
            <WProgress
              :percent="Math.round((row.dailyQuotaUsed / row.dailyQuotaTotal) * 100)"
              :show-text="false"
              size="small"
            />
          </div>
        </template>

        <template #auth="{ row }">
          <WStatus
            :type="authMeta[row.authStatus as MediaAccount['authStatus']].type"
            :label="authMeta[row.authStatus as MediaAccount['authStatus']].label"
            :pulse="row.authStatus === 'authorized'"
          />
        </template>

        <template #sync="{ row }">
          <WSwitch v-model="row.autoSync" type="primary" />
        </template>

        <template #actions="{ row }">
          <WButton
            v-if="row.authStatus !== 'authorized'"
            size="small"
            type="warning"
            @click="handleReauth(row)"
          >
            重新授权
          </WButton>
          <span v-else class="expire-hint">至 {{ row.expireAt }}</span>
        </template>
      </WTable>
    </WCard>

    <WModal v-model="bindModalVisible" title="接入新自媒体账号" width="480px">
      <WForm :model="newAcc" label-width="84px">
        <WFormItem label="所属平台">
          <WSelect v-model="newAcc.platform" style="width: 100%">
            <option v-for="p in platforms" :key="p.key" :value="p.key">{{ p.name }}</option>
          </WSelect>
        </WFormItem>
        <WFormItem label="账号名称">
          <WInput v-model="newAcc.accountName" placeholder="例如：AI 产品实验室" />
        </WFormItem>
        <WFormItem label="账号 ID">
          <WInput v-model="newAcc.handle" placeholder="例如：@ai_product_lab" />
        </WFormItem>
        <WFormItem label="垂直赛道">
          <WInput v-model="newAcc.niche" placeholder="例如：科技 / 效率工具" />
        </WFormItem>
        <WFormItem label="负责人">
          <WInput v-model="newAcc.operator" />
        </WFormItem>
      </WForm>
      <template #footer>
        <WButton @click="bindModalVisible = false">取消</WButton>
        <WButton type="primary" @click="handleBindSubmit">确认绑定</WButton>
      </template>
    </WModal>
  </div>
</template>

<style scoped>
.account-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.account-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--w-text-color, #111827);
}

.account-handle {
  font-size: 11px;
  color: var(--w-text-secondary, #6b7280);
}

.quota-cell {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
}

.expire-hint {
  font-size: 12px;
  color: var(--w-text-secondary, #9ca3af);
}

.account-preview {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.account-preview__title {
  font-size: 14px;
  font-weight: 700;
  color: var(--w-text-color, #111827);
}

.account-preview__meta {
  font-size: 12px;
  color: var(--w-text-secondary, #6b7280);
}

.account-preview__stats {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--color-primary, #4827ec);
  font-weight: 600;
  padding-top: 4px;
  border-top: 1px solid var(--w-border-color, #e5e7eb);
}
</style>
