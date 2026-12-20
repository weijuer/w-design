<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  WAvatar,
  WButton,
  WCard,
  WChip,
  WInput,
  WMessage,
  WPageHeader,
  WSegmented
} from 'w-design-vue'
import { platformMap, type PlatformKey } from '@/mock/media'

defineOptions({ name: 'InteractionsPage' })

interface InteractionItem {
  id: string
  user: string
  platform: PlatformKey
  type: 'comment' | 'dm' | 'lead'
  content: string
  postTitle: string
  time: string
  replied: boolean
  replyDraft: string
}

const filterType = ref<'all' | 'comment' | 'dm' | 'lead'>('all')

const items = ref<InteractionItem[]>([
  {
    id: 'int-1',
    user: '小林不熬夜',
    platform: 'xiaohongshu',
    type: 'comment',
    content: '666！请问这套 AI Agent 工作流的配置文件能发我一份吗？已经点赞收藏了！',
    postTitle: 'AI Agent 个人工作流自动化实测',
    time: '3分钟前',
    replied: false,
    replyDraft: '已私信发送配置清单与使用教程链接，注意查收哦～'
  },
  {
    id: 'int-2',
    user: 'TechBrand 市场部',
    platform: 'wechat',
    type: 'lead',
    content: '你好，我们是效率软件品牌方，希望预约下周头条评测合作，请问如何联系商务？',
    postTitle: '为什么越来越多人开始戒掉“伪自律”打卡？',
    time: '18分钟前',
    replied: false,
    replyDraft: '感谢认可！已将商务对接微信与刊例发送至您的后台私信。'
  },
  {
    id: 'int-3',
    user: '@alex_design',
    platform: 'instagram',
    type: 'dm',
    content: 'Love the carousel typography! Which font family did you use on slide 1?',
    postTitle: 'Minimalist UI Rules Every Creator Should Know',
    time: '45分钟前',
    replied: true,
    replyDraft: 'Thanks! We used Inter + PingFang SC with tight tracking.'
  },
  {
    id: 'int-4',
    user: '创业路上的阿凯',
    platform: 'douyin',
    type: 'comment',
    content: '口播前3秒太抓人了，请问提词器用的是哪款工具？',
    postTitle: '30秒口播脚本拆解',
    time: '1小时前',
    replied: false,
    replyDraft: '我们直接用的 W.Media Studio 内置口播提词器模式，超顺手！'
  }
])

const filtered = computed(() =>
  filterType.value === 'all' ? items.value : items.value.filter(i => i.type === filterType.value)
)

const sendReply = (item: InteractionItem) => {
  if (!item.replyDraft.trim()) {
    WMessage.warning('请输入回复内容')
    return
  }
  item.replied = true
  WMessage.success(`已向 ${item.user} 发送跨平台回复`)
}
</script>

<template>
  <div class="media-page">
    <WPageHeader
      title="评论与私信聚合中心"
      subtitle="一站式处理全平台高赞评论、粉丝私信与高意向商务合作线索。"
    >
      <template #tags>
        <WChip type="danger" size="small" flat>
          {{ items.filter(i => !i.replied).length }} 条待回复
        </WChip>
      </template>
      <template #extra>
        <WSegmented
          v-model="filterType"
          :options="[
            { label: '全部互动', value: 'all' },
            { label: '高赞评论', value: 'comment' },
            { label: '粉丝私信', value: 'dm' },
            { label: '商务线索', value: 'lead' }
          ]"
          size="small"
        />
      </template>
    </WPageHeader>

    <div class="interaction-list">
      <WCard v-for="item in filtered" :key="item.id">
        <div class="interaction-row">
          <div class="interaction-row__head">
            <div class="interaction-user">
              <WAvatar size="small">{{ item.user.charAt(0) }}</WAvatar>
              <strong>{{ item.user }}</strong>
              <span
                class="platform-pill"
                :style="{
                  background: platformMap[item.platform].bg,
                  color: platformMap[item.platform].color
                }"
              >
                {{ platformMap[item.platform].name }}
              </span>
              <WChip
                :type="item.type === 'lead' ? 'warning' : item.type === 'dm' ? 'primary' : 'info'"
                size="small"
                flat
              >
                {{ item.type === 'lead' ? '商务线索' : item.type === 'dm' ? '私信' : '评论' }}
              </WChip>
            </div>
            <div class="interaction-meta">
              <span>{{ item.time }}</span>
              <WChip :type="item.replied ? 'success' : 'danger'" size="small" flat>
                {{ item.replied ? '已回复' : '待处理' }}
              </WChip>
            </div>
          </div>

          <div class="interaction-content">{{ item.content }}</div>
          <div class="interaction-source">来源作品：《{{ item.postTitle }}》</div>

          <div class="interaction-reply">
            <WInput v-model="item.replyDraft" placeholder="输入快捷回复内容..." style="flex: 1" />
            <WButton type="primary" :disabled="item.replied" @click="sendReply(item)">
              {{ item.replied ? '已发送' : '一键回复' }}
            </WButton>
          </div>
        </div>
      </WCard>
    </div>
  </div>
</template>

<style scoped>
.interaction-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.interaction-row {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.interaction-row__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.interaction-user,
.interaction-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.interaction-meta {
  font-size: 12px;
  color: var(--w-text-secondary, #6b7280);
}

.interaction-content {
  font-size: 14px;
  line-height: 1.6;
  color: var(--w-text-color, #111827);
}

.interaction-source {
  font-size: 12px;
  color: var(--w-text-secondary, #6b7280);
}

.interaction-reply {
  display: flex;
  gap: 10px;
  padding-top: 6px;
}
</style>
