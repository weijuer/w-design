# PullRefresh & List 下拉刷新与列表

移动端常用的下拉刷新（支持 Touch 手势与自定义提示文案）与触底自动加载更多列表（支持加载状态、错误重试与完成态）。

## 下拉刷新与滚动加载

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmCell, WmList, WmPullRefresh, showToast } from 'w-design-mobile'

const list = ref([1, 2, 3, 4, 5])
const refreshing = ref(false)
const loading = ref(false)
const finished = ref(false)

const onRefresh = () => {
  setTimeout(() => {
    refreshing.value = false
    list.value = [1, 2, 3, 4, 5]
    finished.value = false
    showToast('刷新成功')
  }, 600)
}

const onLoad = () => {
  setTimeout(() => {
    const start = list.value.length + 1
    for (let i = 0; i < 3; i++) list.value.push(start + i)
    loading.value = false
    if (list.value.length >= 12) finished.value = true
  }, 500)
}
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; border: 1px solid var(--w-border-color, #ebedf0); border-radius: 12px; overflow: hidden;">
    <WmPullRefresh
      v-model="refreshing"
      pulling-text="继续下拉即可刷新"
      loosing-text="松开立即刷新"
      loading-text="正在同步最新数据..."
      :head-height="56"
      @refresh="onRefresh"
    >
      <WmList
        v-model:loading="loading"
        :finished="finished"
        finished-text="已经到底啦"
        @load="onLoad"
      >
        <WmCell v-for="item in list" :key="item" :title="`列表项 #${item}`" value="详情" is-link />
      </WmList>
    </WmPullRefresh>
  </div>
</template>
```

## 加载失败与点击重试

当列表请求异常时，设置 `error` 为 `true`，用户点击错误提示可再次触发 `load` 事件。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmButton, WmCell, WmList } from 'w-design-mobile'

const items = ref(['订单记录 #101', '订单记录 #102'])
const loading = ref(false)
const error = ref(true)

const onRetry = () => {
  setTimeout(() => {
    items.value.push(`订单记录 #${101 + items.value.length}`)
    loading.value = false
    error.value = false
  }, 400)
}
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px;">
    <WmButton size="small" @click="error = true">模拟请求失败</WmButton>
    <div style="border: 1px solid var(--w-border-color, #ebedf0); border-radius: 12px; overflow: hidden;">
      <WmList
        v-model:loading="loading"
        v-model:error="error"
        error-text="网络开小差了，点击重新加载"
        @load="onRetry"
      >
        <WmCell v-for="item in items" :key="item" :title="item" value="已完成" />
      </WmList>
    </div>
  </div>
</template>
```

## API 参考

### WmPullRefresh Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `modelValue` (`v-model`) | 是否处于刷新中状态 | `boolean` | `false` |
| `pullingText` | 下拉过程提示文案 | `string` | `'下拉即可刷新...'` |
| `loosingText` | 释放过程提示文案 | `string` | `'释放即可刷新...'` |
| `loadingText` | 加载过程提示文案 | `string` | `'加载中...'` |
| `headHeight` | 顶部内容高度（px） | `number` | `50` |
| `disabled` | 是否禁用下拉刷新 | `boolean` | `false` |

### WmList Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `loading` (`v-model:loading`) | 是否处于加载状态 | `boolean` | `false` |
| `finished` | 是否已加载完成 | `boolean` | `false` |
| `error` (`v-model:error`) | 是否加载失败 | `boolean` | `false` |
| `loadingText` | 加载中提示文案 | `string` | `'加载中...'` |
| `finishedText` | 加载完成提示文案 | `string` | `'没有更多了'` |
| `errorText` | 加载失败提示文案 | `string` | `'请求失败，点击重新加载'` |
| `offset` | 触底偏移阈值（px） | `number` | `120` |
