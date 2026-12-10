<script setup lang="ts">
import { ref } from 'vue'
import {
  WAvatar,
  WButton,
  WCard,
  WForm,
  WFormItem,
  WIcon,
  WInput,
  WSelect,
  WTab,
  WTabs
} from 'w-design-vue'
import { useUserStore } from '@/stores/user'

defineOptions({ name: 'ProfilePage' })

const userStore = useUserStore()
const form = ref({
  username: userStore.currentUser.name,
  email: userStore.currentUser.email,
  phone: '138-0013-8000',
  nickname: '超级管理员',
  bio: '热爱编程，热爱生活。',
  location: '中国·上海'
})

const activeTab = ref(0)
const handleSubmit = () => {
  console.log('submit', form.value)
}
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
    <WCard class="rounded-xl border-0 shadow-sm">
      <div class="flex flex-col items-center text-center">
        <WAvatar :src="userStore.currentUser.avatar" :size="80" />
        <h3 class="mt-3 font-semibold text-lg">{{ userStore.currentUser.name }}</h3>
        <p class="text-sm text-gray-500">{{ userStore.currentUser.role }}</p>
        <p class="text-xs text-gray-400 mt-2">加入于 2023 年 3 月</p>
        <div
          class="grid grid-cols-3 gap-4 w-full mt-4 pt-4 border-t border-gray-100 dark:border-gray-800"
        >
          <div>
            <div class="text-lg font-bold">128</div>
            <div class="text-xs text-gray-500">项目</div>
          </div>
          <div>
            <div class="text-lg font-bold">2.4k</div>
            <div class="text-xs text-gray-500">关注者</div>
          </div>
          <div>
            <div class="text-lg font-bold">96</div>
            <div class="text-xs text-gray-500">评分</div>
          </div>
        </div>
      </div>
    </WCard>

    <div class="lg:col-span-2">
      <WCard class="rounded-xl border-0 shadow-sm">
        <WTabs v-model="activeTab">
          <WTab name="basic" title="基本信息">
            <WForm :model="form" label-width="90px" class="max-w-xl mt-4">
              <WFormItem label="用户名">
                <WInput v-model="form.username" />
              </WFormItem>
              <WFormItem label="昵称">
                <WInput v-model="form.nickname" />
              </WFormItem>
              <WFormItem label="邮箱">
                <WInput v-model="form.email" />
              </WFormItem>
              <WFormItem label="手机">
                <WInput v-model="form.phone" />
              </WFormItem>
              <WFormItem label="所在地">
                <WSelect v-model="form.location" class="w-full">
                  <option>中国·上海</option>
                  <option>中国·北京</option>
                  <option>中国·深圳</option>
                </WSelect>
              </WFormItem>
              <WFormItem label="简介">
                <WInput v-model="form.bio" type="textarea" :rows="3" />
              </WFormItem>
              <WFormItem>
                <WButton type="primary" @click="handleSubmit">保存</WButton>
              </WFormItem>
            </WForm>
          </WTab>
          <WTab name="security" title="安全设置">
            <div class="space-y-3 mt-4">
              <div
                v-for="s in [
                  {
                    icon: 'lock',
                    title: '登录密码',
                    desc: '定期更换密码有助于账户安全',
                    action: '修改'
                  },
                  {
                    icon: 'smartphone',
                    title: '手机绑定',
                    desc: '已绑定 138****8000',
                    action: '更换'
                  },
                  { icon: 'shield', title: '两步验证', desc: '增强账户登录安全性', action: '开启' }
                ]"
                :key="s.title"
                class="flex items-center gap-4 p-4 rounded-lg border border-gray-100 dark:border-gray-800 hover:border-blue-200 transition-colors"
              >
                <div
                  class="w-10 h-10 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center"
                >
                  <WIcon :name="s.icon" class="text-lg" />
                </div>
                <div class="flex-1">
                  <div class="text-sm font-medium">{{ s.title }}</div>
                  <div class="text-xs text-gray-500 mt-0.5">{{ s.desc }}</div>
                </div>
                <button class="text-sm text-blue-500 hover:text-blue-600">{{ s.action }}</button>
              </div>
            </div>
          </WTab>
        </WTabs>
      </WCard>
    </div>
  </div>
</template>
