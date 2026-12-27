# Tree 树形控件

用清晰的层级结构展示信息，支持默认展开、可勾选复选框、多选与禁用节点。

## 基础用法与默认展开

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTree } from 'w-design-vue'

const selected = ref<string[]>([])
const treeData = [
  {
    key: 'docs',
    title: '文档中心',
    children: [
      { key: 'guide', title: '快速上手' },
      { key: 'theme', title: '主题定制' }
    ]
  },
  {
    key: 'components',
    title: '组件源码',
    children: [
      {
        key: 'form',
        title: '表单组件',
        children: [
          { key: 'input', title: 'Input 输入框' },
          { key: 'select', title: 'Select 选择器' }
        ]
      },
      { key: 'feedback', title: '反馈组件' }
    ]
  }
]
</script>

<template>
  <div class="demo-col">
    <WTree
      :tree-data="treeData"
      :default-expanded-nodes="['docs', 'components']"
      @select="(nodes) => (selected = nodes)"
    />
    <div class="demo-info">当前选中节点：{{ selected.join(', ') || '无' }}</div>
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

## 可勾选复选框树（支持级联开关）

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTree, WSwitch } from 'w-design-vue'

const cascade = ref(true)
const checkedKeys = ref(['role-read'])
const treeData = [
  {
    key: 'system',
    title: '系统管理',
    children: [
      { key: 'user', title: '用户管理' },
      { key: 'role-read', title: '角色查看' },
      { key: 'role-edit', title: '角色编辑' }
    ]
  },
  {
    key: 'audit',
    title: '安全审计',
    children: [
      { key: 'login-log', title: '登录日志' },
      { key: 'op-log', title: '操作记录' }
    ]
  }
]
</script>

<template>
  <div class="demo-col">
    <div class="demo-switch">
      <span>父子级联勾选：</span>
      <WSwitch v-model="cascade" type="primary" />
      <span class="demo-mode">{{ cascade ? '级联模式（含半选联动）' : '独立勾选（check-strictly）' }}</span>
    </div>
    <WTree
      :tree-data="treeData"
      checkable
      :check-strictly="!cascade"
      :default-expanded-nodes="['system', 'audit']"
      :default-checked-nodes="checkedKeys"
      @update:checked-nodes="(keys) => (checkedKeys = keys)"
    />
    <div class="demo-info">已勾选节点：{{ checkedKeys.join(', ') || '无' }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.demo-switch {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
.demo-mode {
  color: var(--color-primary, #4827ec);
  font-weight: 500;
}
.demo-info {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## 多选与禁用节点

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WTree } from 'w-design-vue'

const selected = ref(['node-1'])
const treeData = [
  {
    key: 'dept',
    title: '研发中心',
    children: [
      { key: 'node-1', title: '前端架构组' },
      { key: 'node-2', title: '基础设施组（禁用）', disabled: true },
      { key: 'node-3', title: '质量保障组' }
    ]
  }
]
</script>

<template>
  <div class="demo-col">
    <WTree
      :tree-data="treeData"
      multiple
      :default-expanded-nodes="['dept']"
      :default-selected-nodes="selected"
      @select="(nodes) => (selected = nodes)"
    />
    <div class="demo-info">多选节点：{{ selected.join(', ') || '无' }}</div>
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

## 万级节点虚拟滚动与全选/反选

开启 `virtual` 后，树控件会将已展开的节点扁平化并仅渲染可视区域节点，同时内部使用 `Set` 实现 `O(1)` 选态查找与 `checkAll()` / `invertCheck()` / `uncheckAll()` 批量操作。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WButton, WSpace, WTree } from 'w-design-vue'

const treeRef = ref<InstanceType<typeof WTree> | null>(null)
const checkedCount = ref(0)

const bigTreeData = Array.from({ length: 200 }, (_, g) => ({
  key: `group-${g}`,
  title: `部门分类 ${g + 1}`,
  children: Array.from({ length: 25 }, (__, m) => ({
    key: `node-${g}-${m}`,
    title: `成员节点 ${g + 1}-${m + 1}`
  }))
}))
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <WSpace wrap>
      <WButton size="small" type="primary" @click="treeRef?.checkAll()">全选</WButton>
      <WButton size="small" @click="treeRef?.invertCheck()">反选</WButton>
      <WButton size="small" @click="treeRef?.uncheckAll()">清空</WButton>
      <WButton size="small" @click="treeRef?.expandAll()">全部展开</WButton>
      <WButton size="small" @click="treeRef?.collapseAll()">全部收起</WButton>
      <span style="font-size: 13px; color: var(--w-text-secondary, #64748b);">已勾选：{{ checkedCount }} 项</span>
    </WSpace>

    <WTree
      ref="treeRef"
      virtual
      :height="280"
      :item-height="32"
      checkable
      :tree-data="bigTreeData"
      :default-expanded-nodes="['group-0', 'group-1']"
      @check="(keys) => (checkedCount = keys.length)"
    />
  </div>
</template>
```

## Props

### WTree Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| tree-data | `any[]` | 必填 | 树节点数据源（`{ key, title, children, disabled }`） |
| checkable | `boolean` | `false` | 是否显示复选框 |
| check-strictly | `boolean` | `false` | 是否取消父子级联勾选关联 |
| multiple | `boolean` | `false` | 是否支持多选 |
| disabled | `boolean` | `false` | 是否禁用整棵树 |
| default-expanded-nodes | `any[]` | `undefined` | 默认展开的节点 Key 集合 |
| expanded-nodes | `any[]` | `undefined` | 受控展开节点集合 |
| default-selected-nodes | `any[]` | `undefined` | 默认选中节点集合 |
| selected-nodes | `any[]` | `undefined` | 受控选中节点集合 |
| default-checked-nodes | `any[]` | `undefined` | 默认勾选节点集合 |
| checked-nodes | `any[]` | `undefined` | 受控勾选节点集合 |
| virtual | `boolean` | `false` | 是否开启扁平化虚拟滚动（适用于千级/万级节点） |
| height | `number \| string` | `360` | 虚拟滚动容器高度 |
| item-height | `number` | `32` | 虚拟滚动单节点高度（px） |
| overscan | `number` | `6` | 虚拟滚动上下缓冲区条数 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| select | 点击选择节点时触发 | `(selectedNodes, eventObj)` |
| expand | 展开/收起节点时触发 | `(expandedNodes, eventObj)` |
| check | 勾选复选框时触发 | `(checkedNodes, { checked, node })` |
| update:checkedNodes | 勾选节点更新时触发 | `(checkedNodes)` |

## Expose Methods（实例方法）

| 方法名 | 说明 | 参数 |
|---|---|---|
| `checkAll` | 勾选全部可用节点 | `() => void` |
| `uncheckAll` | 清空全部勾选 | `() => void` |
| `invertCheck` | 反选可用节点并自动同步父子级联状态 | `() => void` |
| `expandAll` | 展开全部目录节点 | `() => void` |
| `collapseAll` | 收起全部目录节点 | `() => void` |
| `scrollToKey` | 虚拟滚动模式下定位到指定节点 Key | `(key: string \| number) => void` |
