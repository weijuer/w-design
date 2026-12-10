# Table 表格

用于展示多条结构化数据，支持排序、自定义列插槽、行选择（含禁用行）、加载状态与空状态。

## 基础用法

```vue preview
<script setup lang="ts">
import { WTable } from 'w-design-vue'

const columns = [
  { key: 'name', label: '姓名', name: 'name' },
  { key: 'role', label: '角色', name: 'role' },
  { key: 'team', label: '所属团队', name: 'team' }
]

const rows = [
  { key: '1', name: '张三', role: '前端架构师', team: '基础架构组' },
  { key: '2', name: '李四', role: 'UI 设计师', team: '体验设计部' },
  { key: '3', name: '王五', role: '测试工程师', team: '质量保障组' }
]
</script>

<template>
  <WTable :columns="columns" :rows="rows" hoverable striped bordered />
</template>
```

## 列排序与自定义单元格插槽

```vue preview
<script setup lang="ts">
import { WTable, WChip, WButton, message } from 'w-design-vue'

const columns = [
  { key: 'name', label: '成员', name: 'name' },
  { key: 'score', label: '绩效分（可排序）', name: 'score', sorter: true, align: 'center' as const },
  { key: 'status', label: '状态', name: 'status', scopedSlot: 'status' },
  { key: 'action', label: '操作', name: 'action', scopedSlot: 'action', align: 'end' as const }
]

const rows = [
  { key: '1', name: 'Alice', score: 96, status: 'active' },
  { key: '2', name: 'Bob', score: 82, status: 'pending' },
  { key: '3', name: 'Charlie', score: 91, status: 'active' }
]
</script>

<template>
  <WTable :columns="columns" :rows="rows" hoverable>
    <template #status="{ data }">
      <WChip :type="data === 'active' ? 'success' : 'warning'" size="small" flat>
        {{ data === 'active' ? '已激活' : '待审核' }}
      </WChip>
    </template>
    <template #action="{ row }">
      <WButton type="primary" size="small" plain @click.stop="message.primary(`查看 ${row.name}`)">
        详情
      </WButton>
    </template>
  </WTable>
</template>
```

## 多选与禁用行

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTable } from 'w-design-vue'

const selectedKeys = ref(['1'])
const columns = [
  { key: 'name', label: '服务名', name: 'name' },
  { key: 'region', label: '区域', name: 'region' },
  { key: 'qps', label: 'QPS', name: 'qps' }
]
const rows = [
  { key: '1', name: 'api-gateway', region: 'cn-east-1', qps: '12,400' },
  { key: '2', name: 'legacy-auth（禁用）', region: 'cn-north-1', qps: '5,820' },
  { key: '3', name: 'billing-core', region: 'cn-south-1', qps: '1,930' }
]
</script>

<template>
  <div class="demo-col">
    <WTable
      :columns="columns"
      :rows="rows"
      type="primary"
      selection-mode="multiple"
      :default-selected-keys="selectedKeys"
      :disabled-keys="['2']"
      hoverable
      @select="(keys) => (selectedKeys = keys)"
    />
    <div class="demo-info">已选中行 Key：{{ selectedKeys.join(', ') || '无' }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.demo-info {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 加载与空数据状态

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTable, WButton, WEmpty } from 'w-design-vue'

const mode = ref<'normal' | 'loading' | 'empty'>('empty')
const columns = [
  { key: 'name', label: '名称', name: 'name' },
  { key: 'desc', label: '说明', name: 'desc' }
]
const baseRows = [
  { key: '1', name: '生产集群', desc: '运行正常' },
  { key: '2', name: '灰度集群', desc: '流量 10%' }
]
</script>

<template>
  <div class="demo-col">
    <div class="demo-row">
      <WButton size="small" :type="mode === 'normal' ? 'primary' : 'default'" @click="mode = 'normal'">正常数据</WButton>
      <WButton size="small" :type="mode === 'loading' ? 'primary' : 'default'" @click="mode = 'loading'">加载中</WButton>
      <WButton size="small" :type="mode === 'empty' ? 'primary' : 'default'" @click="mode = 'empty'">空状态</WButton>
    </div>
    <WTable
      :columns="columns"
      :rows="mode === 'empty' ? [] : baseRows"
      :loading-state="mode === 'loading' ? 'loading' : 'idle'"
    >
      <template #empty-content>
        <WEmpty description="暂无匹配的数据记录" />
      </template>
    </WTable>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.demo-row {
  display: flex;
  gap: 8px;
}
</style>
```

## 大数据集与分页

表格本身不会对传入行做虚拟滚动。对大数据集应分页请求，只把当前页传给表格；下面用 1,000 条模拟数据展示本地分页组合。真实业务可将 `change` 回调接到接口请求，并保留当前页加载状态。

```vue preview
<script setup lang="ts">
import { computed, ref } from 'vue'
import { WPagination, WTable } from 'w-design-vue'

const current = ref(1)
const pageSize = 20
const allRows = Array.from({ length: 1000 }, (_, index) => ({
  id: index + 1,
  title: `内容草稿 ${String(index + 1).padStart(4, '0')}`,
  platform: ['小红书', '抖音', '公众号'][index % 3],
  views: (index * 137 + 860).toLocaleString('zh-CN')
}))
const rows = computed(() => allRows.slice((current.value - 1) * pageSize, current.value * pageSize))
const columns = [
  { key: 'id', name: 'id', label: '编号', width: 84 },
  { key: 'title', name: 'title', label: '内容' },
  { key: 'platform', name: 'platform', label: '平台' },
  { key: 'views', name: 'views', label: '阅读量', align: 'end' as const }
]
</script>

<template>
  <WTable :columns="columns" :rows="rows" row-key="id" striped hoverable>
    <template #end>
      <WPagination :current="current" :page-size="pageSize" :total="allRows.length" show-controls @change="current = $event" />
    </template>
  </WTable>
</template>
```

## 固定表头与表尾汇总

通过限制表格滚动区域高度和 `position: sticky` 可以固定表头、汇总行。表格提供 `tfoot` 插槽；固定效果作用于滚动容器内，不会锁住页面滚动。

```vue preview
<script setup lang="ts">
import { WTable } from 'w-design-vue'

const columns = [
  { key: 'name', name: 'name', label: '账号' },
  { key: 'posts', name: 'posts', label: '已发布', align: 'end' as const },
  { key: 'views', name: 'views', label: '累计阅读', align: 'end' as const }
]
const rows = Array.from({ length: 12 }, (_, index) => ({
  key: String(index + 1), name: `运营账号 ${index + 1}`, posts: 12 + index, views: `${(index + 1) * 1.28} 万`
}))
</script>

<template>
  <WTable class="sticky-table" :columns="columns" :rows="rows" row-key="key" bordered>
    <template #tfoot>
      <strong>合计</strong><span> 234 篇内容 · 99.8 万阅读</span>
    </template>
  </WTable>
</template>

<style>
.sticky-table .w-table__main { max-block-size: 260px; }
.sticky-table .w-table__thead th { position: sticky; inset-block-start: 0; z-index: 2; }
.sticky-table .w-table tfoot { position: sticky; inset-block-end: 0; z-index: 1; background: var(--w-bg-color, #fff); box-shadow: 0 -1px 0 var(--w-border-color-default, #e5e7eb); }
</style>
```

## 分页加载更多

对于信息流式列表，可在 `end` 插槽放置“加载更多”操作，并在父级累积新数据。下面演示本地异步加载状态；接入服务端时，应在请求失败后保留已有行并提供重试操作。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WTable } from 'w-design-vue'

const page = ref(1)
const loading = ref(false)
const rows = ref(Array.from({ length: 5 }, (_, index) => ({ key: index + 1, title: `已加载内容 ${index + 1}`, status: '已发布' })))
const columns = [
  { key: 'title', name: 'title', label: '内容标题' },
  { key: 'status', name: 'status', label: '状态' }
]
const loadMore = async () => {
  if (loading.value) return
  loading.value = true
  await new Promise((resolve) => setTimeout(resolve, 500))
  const nextPage = page.value + 1
  rows.value = [...rows.value, ...Array.from({ length: 5 }, (_, index) => ({ key: (nextPage - 1) * 5 + index + 1, title: `已加载内容 ${(nextPage - 1) * 5 + index + 1}`, status: '待发布' }))]
  page.value = nextPage
  loading.value = false
}
</script>

<template>
  <WTable :columns="columns" :rows="rows" row-key="key" :aria-busy="loading">
    <template #end>
      <div class="load-more">
        <span role="status" aria-live="polite">{{ loading ? '正在加载内容…' : `已加载 ${rows.length} 条` }}</span>
        <WButton size="small" :disabled="loading" @click="loadMore">{{ loading ? '加载中' : '加载更多' }}</WButton>
      </div>
    </template>
  </WTable>
</template>

<style scoped>
.load-more { display: flex; justify-content: space-between; align-items: center; gap: 12px; color: var(--color-contrast-medium, #6b7280); font-size: 13px; }
</style>
```

## 自定义列渲染

列配置中的 `scopedSlot` 与同名插槽配合，可按业务状态渲染徽标、操作按钮或链接。插槽参数提供当前行、单元格值和当前页内索引。

```vue preview
<script setup lang="ts">
import { WButton, WChip, WTable, message } from 'w-design-vue'

const columns = [
  { key: 'title', name: 'title', label: '内容标题' },
  { key: 'platform', name: 'platform', label: '平台' },
  { key: 'status', name: 'status', label: '状态', scopedSlot: 'status' },
  { key: 'action', name: 'action', label: '操作', scopedSlot: 'action', align: 'end' as const }
]
const rows = [
  { key: '1', title: '春季上新预热视频', platform: '抖音', status: '已发布' },
  { key: '2', title: '品牌故事图文', platform: '小红书', status: '审核中' },
  { key: '3', title: '本周精选合集', platform: '公众号', status: '草稿' }
]
</script>

<template>
  <WTable :columns="columns" :rows="rows" row-key="key">
    <template #status="{ data }">
      <WChip size="small" :type="data === '已发布' ? 'success' : data === '审核中' ? 'warning' : 'default'" flat>{{ data }}</WChip>
    </template>
    <template #action="{ row }">
      <WButton size="small" @click.stop="message.info(`打开：${row.title}`)">查看</WButton>
    </template>
  </WTable>
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| columns | `ColumnType[]` | `[]` | 列配置数组（支持 `key`、`label`、`name`、`width`、`align`、`sorter`、`scopedSlot`） |
| rows | `any[]` | `[]` | 数据行数组 |
| row-key | `string` | `'key'` | 行唯一标识字段名 |
| type | `'default' \| 'primary' \| 'success' \| 'warning' \| 'info' \| 'danger'` | `undefined` | 选中高亮主题色 |
| selection-mode | `'single' \| 'multiple'` | `undefined` | 行选择模式 |
| default-selected-keys | `Array<string \| number>` | `undefined` | 默认选中的行 Key |
| disabled-keys | `Array<string \| number>` | `undefined` | 禁止选择的行 Key 集合 |
| loading-state | `'idle' \| 'loading' \| ...` | `'idle'` | 表格加载状态 |
| hoverable | `boolean` | `false` | 鼠标悬浮行高亮 |
| striped | `boolean` | `false` | 斑马纹样式 |
| bordered | `boolean` | `false` | 是否显示边框 |
| hide-header | `boolean` | `false` | 是否隐藏表头 |
| empty-content | `string \| object` | `'No rows to display.'` | 空数据文案 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| select | 选中行变化时触发 | `(keys: Array<string \| number>)` |

## Slots

| 名称 | 说明 |
|------|------|
| top | 表格顶部区域 |
| end | 表格底部区域 |
| empty-content | 自定义空数据内容 |
| `[column.scopedSlot]` | 自定义列单元格（参数 `{ index, row, data }`） |
