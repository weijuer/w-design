<script setup lang="ts">
import { computed, ref } from 'vue'
import { WButton, WIcon, WInput } from 'w-design-vue'
import { useMessageStore } from '@/stores/message'

defineOptions({ name: 'MessagePage' })

const store = useMessageStore()
const activeCat = ref('all')
const keyword = ref('')

const filtered = computed(() => {
  return store.list.filter(m => {
    const matchCat = activeCat.value === 'all' || m.type === activeCat.value
    const matchKw =
      !keyword.value || m.title.includes(keyword.value) || m.content.includes(keyword.value)
    return matchCat && matchKw
  })
})

const iconMap: Record<string, string> = {
  system: 'setting',
  order: 'shopping-cart',
  user: 'user',
  security: 'shield'
}

const bgMap: Record<string, string> = {
  system: 'bg-gray-500',
  order: 'bg-blue-500',
  user: 'bg-emerald-500',
  security: 'bg-amber-500'
}
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-4 gap-4 h-full">
    <div class="md:col-span-1 space-y-1">
      <WInput v-model="keyword" placeholder="搜索消息" clearable class="mb-3" size="small">
        <template #prefix><WIcon name="search" class="text-xs" /></template>
      </WInput>
      <button
        v-for="c in [{ key: 'all', label: '全部', unread: store.unreadCount }, ...store.categories]"
        :key="c.key"
        class="w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between transition-colors"
        :class="
          activeCat === c.key
            ? 'bg-blue-50 text-blue-600 font-medium'
            : 'hover:bg-gray-50 text-gray-600'
        "
        @click="activeCat = c.key"
      >
        <span class="flex items-center gap-2">
          <WIcon v-if="c.key !== 'all'" :name="iconMap[c.key]" class="text-sm" />
          {{ c.label }}
        </span>
        <span class="text-xs text-gray-400">
          <span v-if="c.unread > 0" class="text-blue-500 font-medium">{{ c.unread }} 未读</span>
          <span v-else>{{ c.unread }}</span>
        </span>
      </button>
    </div>

    <div
      class="md:col-span-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden"
    >
      <div
        class="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800"
      >
        <span class="font-semibold">消息列表</span>
        <WButton size="small" text @click="store.markAllRead()">
          <WIcon name="check" class="mr-1" />
          全部已读
        </WButton>
      </div>
      <div class="divide-y divide-gray-100 dark:divide-gray-800 max-h-[600px] overflow-y-auto">
        <div
          v-for="m in filtered"
          :key="m.id"
          class="px-4 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 cursor-pointer transition-colors"
          :class="{ 'bg-blue-50/30 dark:bg-blue-900/5': !m.read }"
          @click="store.markRead(m.id)"
        >
          <div class="flex items-start gap-3">
            <div
              class="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
              :class="bgMap[m.type]"
            >
              <WIcon :name="iconMap[m.type]" class="text-sm" />
            </div>
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <span class="text-sm font-medium">{{ m.title }}</span>
                <span v-if="!m.read" class="w-1.5 h-1.5 rounded-full bg-blue-500" />
              </div>
              <p class="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{{ m.content }}</p>
              <div class="flex items-center gap-3 mt-2 text-xs text-gray-400">
                <span>{{ m.sender }}</span>
                <span>{{ m.time }}</span>
              </div>
            </div>
          </div>
        </div>
        <div v-if="filtered.length === 0" class="text-center py-16 text-gray-400">
          <WIcon name="inbox" class="text-4xl mb-2" />
          <div class="text-sm">暂无消息</div>
        </div>
      </div>
    </div>
  </div>
</template>
