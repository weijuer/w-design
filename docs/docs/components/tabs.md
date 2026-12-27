# Tabs 标签页

分隔内容上有关联但属于不同类别的数据集合，支持多种视觉变体与方向定位。

## 基础用法与变体

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTabs, WTab } from 'w-design-vue'

const active = ref(0)
</script>

<template>
  <div class="demo-col">
    <WTabs v-model="active" variant="underline">
      <WTab title="概览" name="overview">这里是概览面板内容。</WTab>
      <WTab title="配置" name="config" :count="3">这里是系统配置项。</WTab>
      <WTab title="日志" name="logs">这里是运行日志记录。</WTab>
      <WTab title="禁用项" name="disabled" disabled>不可访问</WTab>
    </WTabs>

    <WTabs variant="pills">
      <WTab title="全部">全部数据列表</WTab>
      <WTab title="进行中">进行中的任务</WTab>
      <WTab title="已完成">已归档任务</WTab>
    </WTabs>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>
```

## 变体、主题色与尺寸

支持 `solid`、`underlined`、`bordered`、`light` 风格与多主题色平滑滑块过渡。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTabs, WTab } from 'w-design-vue'

const activeColor = ref(0)
</script>

<template>
  <div class="demo-col">
    <WTabs v-model="activeColor" variant="solid" color="primary" radius="full">
      <WTab title="照片">照片与相册管理</WTab>
      <WTab title="音乐">无损音乐播放列表</WTab>
      <WTab title="视频">高清视频剪辑素材</WTab>
    </WTabs>

    <WTabs variant="bordered" color="success" size="lg" radius="lg">
      <WTab title="实时监控">服务运行正常</WTab>
      <WTab title="性能指标">平均延迟 18ms</WTab>
      <WTab title="告警记录">暂无未处理告警</WTab>
    </WTabs>

    <WTabs variant="light" color="warning" size="sm">
      <WTab title="待审核">3 条内容待审核</WTab>
      <WTab title="已通过">24 条已发布</WTab>
      <WTab title="已驳回">1 条需修改</WTab>
    </WTabs>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>
```

## 卡片风格与居中对齐

```vue preview
<script setup lang="ts">
import { WTabs, WTab } from 'w-design-vue'
</script>

<template>
  <WTabs variant="cards" centered>
    <WTab title="Vue 3">组合式 API 与响应式系统</WTab>
    <WTab title="TypeScript">完备的类型推导支持</WTab>
    <WTab title="Vite">极速开发构建体验</WTab>
  </WTabs>
</template>
```

## Props

### WTabs Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `number` | `0` | 当前激活标签索引（支持 `v-model`） |
| variant | `'default' \| 'pills' \| 'underline' \| 'cards' \| 'solid' \| 'underlined' \| 'bordered' \| 'light'` | `'default'` | 标签页风格 |
| color | `'default' \| 'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 激活态主题色 |
| size | `'sm' \| 'md' \| 'lg'` | `'md'` | 标签栏尺寸 |
| radius | `'none' \| 'sm' \| 'md' \| 'lg' \| 'full'` | `'md'` | 圆角尺寸 |
| position | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | 标签栏位置 |
| grow | `boolean` | `false` | 标签是否均分宽度 |
| centered | `boolean` | `false` | 标签栏是否居中 |

### WTab Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| title | `string` | 必填 | 标签标题 |
| name | `string` | `''` | 标签标识符 |
| icon | `string` | `''` | 图标名称 |
| count | `number` | `0` | 徽标计数 |
| disabled | `boolean` | `false` | 是否禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 切换标签时触发 | `(index: number)` |
| change | 切换标签时触发 | `(name: string, index: number)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | `WTab` 子标签页 |
| icon | 自定义标签图标 |
