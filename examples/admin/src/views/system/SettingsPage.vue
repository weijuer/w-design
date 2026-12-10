<script setup lang="ts">
import { ref } from 'vue'
import { WCard, WIcon, WSwitch, WTabs, WTab } from 'w-design-vue'
import { useAppStore } from '@/stores/app'

defineOptions({ name: 'SettingsPage' })

const appStore = useAppStore()
const activeTab = ref(0)
const notify = ref({ email: true, sms: false, push: true, weekly: true })
const privacy = ref({ showProfile: true, allowSearch: true, activityVisible: false })
</script>

<template>
  <div class="space-y-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <WTabs v-model="activeTab">
        <WTab name="appearance" title="外观">
          <div class="max-w-2xl mt-4 space-y-4">
            <div
              class="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800"
            >
              <div class="flex items-center gap-3">
                <div
                  class="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center"
                >
                  <WIcon :name="appStore.isDark ? 'moon' : 'sun'" class="text-lg text-gray-500" />
                </div>
                <div>
                  <div class="text-sm font-medium">深色模式</div>
                  <div class="text-xs text-gray-500">切换界面主题</div>
                </div>
              </div>
              <WSwitch v-model="appStore.isDark" />
            </div>
            <div
              class="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800"
            >
              <div class="flex items-center gap-3">
                <div
                  class="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center"
                >
                  <WIcon name="menu-fold" class="text-lg text-gray-500" />
                </div>
                <div>
                  <div class="text-sm font-medium">侧边栏默认折叠</div>
                  <div class="text-xs text-gray-500">启动时折叠侧边栏</div>
                </div>
              </div>
              <WSwitch v-model="appStore.asideCollapsed" />
            </div>
          </div>
        </WTab>
        <WTab name="notification" title="通知">
          <div class="max-w-2xl mt-4 space-y-3">
            <div
              v-for="(_v, k) in notify"
              :key="k"
              class="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800"
            >
              <div>
                <div class="text-sm font-medium capitalize">{{ k }} 通知</div>
                <div class="text-xs text-gray-500">接收 {{ k }} 渠道的消息通知</div>
              </div>
              <WSwitch v-model="notify[k as keyof typeof notify]" />
            </div>
          </div>
        </WTab>
        <WTab name="privacy" title="隐私">
          <div class="max-w-2xl mt-4 space-y-3">
            <div
              v-for="(_v, k) in privacy"
              :key="k"
              class="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-800"
            >
              <div>
                <div class="text-sm font-medium">
                  {{
                    k === 'showProfile'
                      ? '公开个人资料'
                      : k === 'allowSearch'
                        ? '允许被搜索'
                        : '活动可见'
                  }}
                </div>
                <div class="text-xs text-gray-500">控制 {{ k }} 相关的隐私设置</div>
              </div>
              <WSwitch v-model="privacy[k as keyof typeof privacy]" />
            </div>
          </div>
        </WTab>
      </WTabs>
    </WCard>
  </div>
</template>
