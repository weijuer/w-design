<script setup lang="ts">
import { useRouter } from 'vue-router'
import { WButton, WIcon, WResult } from 'w-design-vue'

defineOptions({ name: 'NotFound' })

const router = useRouter()
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
    <WResult status="error" title="404" sub-title="抱歉，您访问的页面不存在">
      <template #extra>
        <WButton type="primary" @click="router.push('/dashboard')">
          <WIcon name="home" class="mr-1" />
          返回首页
        </WButton>
      </template>
    </WResult>
  </div>
</template>
