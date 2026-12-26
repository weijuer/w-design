# Tabs & Collapse 标签页与折叠面板

移动端顶部滑动标签栏（支持切换动画、收缩对齐、禁用项与底边框控制）与手风琴折叠面板。

## 标签页与手风琴折叠

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmCollapse, WmCollapseItem, WmTab, WmTabs } from 'w-design-mobile'

const tab = ref(0)
const shrinkTab = ref('all')
const activeNames = ref('1')
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
    <WmTabs v-model="tab" animated>
      <WmTab :name="0" title="精选推荐">精选推荐内容区域（支持 animated 动画）</WmTab>
      <WmTab :name="1" title="热门榜单">热门榜单内容区域</WmTab>
      <WmTab :name="2" title="不可选" disabled>禁用页内容</WmTab>
    </WmTabs>

    <WmTabs v-model="shrinkTab" shrink :border="false">
      <WmTab name="all" title="全部">收缩左对齐展示</WmTab>
      <WmTab name="new" title="上新">上新商品列表</WmTab>
    </WmTabs>

    <WmCollapse v-model="activeNames" accordion>
      <WmCollapseItem name="1" title="企业级定制能力" value="展开">
        支持通过 WmConfigProvider 运行时切换品牌主色与暗黑模式。
      </WmCollapseItem>
      <WmCollapseItem name="2" title="Liquid Glass 质感">
        弹窗、导航栏与底部栏原生支持液态玻璃磨砂效果。
      </WmCollapseItem>
    </WmCollapse>
  </div>
</template>
```

## API 参考

### WmTabs Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `modelValue` (`v-model`) | 当前激活标签的 `name` | `number \| string` | `0` |
| `animated` | 是否开启切换转场动画 | `boolean` | `false` |
| `shrink` | 是否开启左侧收缩布局 | `boolean` | `false` |
| `border` | 是否显示标签栏外边框 | `boolean` | `true` |

### WmTab Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `name` | 标签名称，作为匹配的标识符 | `number \| string` | 索引 |
| `title` | 标题 | `string` | `''` |
| `disabled` | 是否禁用标签 | `boolean` | `false` |
