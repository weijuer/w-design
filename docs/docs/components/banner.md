# Banner 公告横幅

参考 CodyHouse Banner 设计的轻量级顶部/区域通告横幅，支持语义色、前置图标、操作区插槽与可关闭交互。

## 基础用法

```vue preview
<script setup lang="ts">
import { WBanner, WButton } from 'w-design-vue'
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <w-banner type="primary" icon="sparkles" title="新版本上线" description="W.Media Studio 已接入 7 大主流自媒体平台实时数据同步。">
      <template #action>
        <w-button size="small" type="primary">立即体验</w-button>
      </template>
    </w-banner>
    <w-banner type="warning" icon="bell" title="授权提醒" description="检测到 X 平台 OAuth Token 即将过期，请及时续期。" />
    <w-banner type="success" icon="check-outlined" title="同步完成" description="今日 20:00 定时任务已全部加入分发队列。" :closable="false" />
  </div>
</template>
```

## 可关闭通知与吸顶公告

横幅可用于展示明确的运营状态或短期公告。可关闭的横幅应通过 `close` 事件同步业务状态；`sticky` 适合页面级公告，需确保横幅不会遮挡页面标题和键盘焦点。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WBanner, WButton } from 'w-design-vue'

const showNotice = ref(true)
</script>

<template>
  <div class="banner-demo">
    <WBanner
      v-if="showNotice"
      type="info"
      icon="bell"
      title="平台授权即将过期"
      description="抖音账号「品牌官方号」授权将在 3 天后到期，续期后才能继续自动发布。"
      @close="showNotice = false"
    >
      <template #action>
        <WButton size="small" type="primary">前往续期</WButton>
      </template>
    </WBanner>
    <WButton v-else size="small" @click="showNotice = true">重新显示通知</WButton>
    <WBanner sticky type="warning" title="定时发布提醒" description="今日 18:00 有 3 条内容待发布，请检查素材和账号授权。" :closable="false" />
  </div>
</template>

<style scoped>
.banner-demo { display: grid; gap: 12px; }
</style>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| title | 横幅标题 | `string` | — |
| description | 横幅描述内容 | `string` | — |
| type | 语义类型 | `'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'primary'` |
| icon | 前置图标名称 | `string` | — |
| closable | 是否可关闭 | `boolean` | `true` |
| sticky | 是否吸顶定位 | `boolean` | `false` |

## Events

| 事件名 | 说明 | 回调参数 |
|---|---|---|
| close | 点击关闭按钮时触发 | — |
