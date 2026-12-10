# Cascader 级联选择器

当一个数据集合有清晰的层级结构时，可通过级联选择器逐级查看并选择。

## 基础用法与悬停展开

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WCascader } from 'w-design-vue'

const area = ref<Array<string | number>>(['zj', 'hz', 'xh'])
const options = [
  {
    label: '浙江省',
    value: 'zj',
    children: [
      {
        label: '杭州市',
        value: 'hz',
        children: [
          { label: '西湖区', value: 'xh' },
          { label: '余杭区', value: 'yh' }
        ]
      },
      {
        label: '宁波市',
        value: 'nb',
        children: [{ label: '鄞州区', value: 'yz' }]
      }
    ]
  },
  {
    label: '江苏省',
    value: 'js',
    children: [
      {
        label: '南京市',
        value: 'nj',
        children: [{ label: '鼓楼区', value: 'gl' }]
      },
      {
        label: '苏州市（禁用）',
        value: 'sz',
        disabled: true
      }
    ]
  }
]
</script>

<template>
  <div class="demo-col">
    <WCascader v-model="area" :options="options" placeholder="请选择省/市/区" />
    <WCascader v-model="area" :options="options" expand-trigger="hover" placeholder="悬停展开下级" />
    <div class="demo-info">已选路径：{{ area.join(' / ') || '无' }}</div>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 340px;
}
.demo-info {
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model-value | `Array<string \| number>` | `[]` | 选中路径值数组（支持 `v-model`） |
| options | `CascaderOption[]` | `[]` | 层级选项数据源 |
| placeholder | `string` | `'请选择'` | 占位文本 |
| separator | `string` | `' / '` | 展示路径分隔符 |
| expand-trigger | `'click' \| 'hover'` | `'click'` | 次级菜单展开方式 |
| clearable | `boolean` | `true` | 是否可清空 |
| disabled | `boolean` | `false` | 是否禁用 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| update:modelValue | 选中路径变化时触发 | `(value: Array<string \| number>)` |
| change | 选中项变化时触发 | `(value, selectedOptions)` |
