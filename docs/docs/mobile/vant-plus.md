# Vant 对标扩展组件 Vant Plus

对标 Vant 4 补齐的高频布局、反馈、日期时间选择、商品卡片与浮动面板组件，均内置平滑过渡动效、暗黑模式与 Liquid Glass 质感支持。

## 间距与 24 栅格布局（Space & Row / Col）

```vue preview
<script setup lang="ts">
import { WmButton, WmCol, WmRow, WmSpace } from 'w-design-mobile'
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
    <WmSpace :size="10" wrap>
      <WmButton type="primary" size="small">标签一</WmButton>
      <WmButton type="success" size="small">标签二</WmButton>
      <WmButton type="warning" size="small">标签三</WmButton>
    </WmSpace>

    <WmRow :gutter="8">
      <WmCol :span="8"><div style="background: var(--color-primary); color: #fff; padding: 8px; text-align: center; border-radius: 6px;">span: 8</div></WmCol>
      <WmCol :span="8"><div style="background: var(--color-primary); color: #fff; padding: 8px; text-align: center; border-radius: 6px; opacity: 0.85;">span: 8</div></WmCol>
      <WmCol :span="8"><div style="background: var(--color-primary); color: #fff; padding: 8px; text-align: center; border-radius: 6px; opacity: 0.7;">span: 8</div></WmCol>
    </WmRow>
  </div>
</template>
```

## 步骤条与环形进度条（Steps & Circle）

切换步骤或进度值时内置平滑动画过渡。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmButton, WmCircle, WmSpace, WmStep, WmSteps } from 'w-design-mobile'

const active = ref(1)
const rate = ref(65)
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
    <WmSteps :active="active">
      <WmStep>买家下单</WmStep>
      <WmStep>商家发货</WmStep>
      <WmStep>交易完成</WmStep>
    </WmSteps>
    <WmSpace>
      <WmButton size="small" @click="active = (active + 1) % 3">下一步</WmButton>
      <WmButton size="small" @click="rate = Math.min(100, rate + 15)">进度 +15%</WmButton>
      <WmButton size="small" @click="rate = Math.max(0, rate - 15)">进度 -15%</WmButton>
    </WmSpace>
    <WmCircle :current-rate="rate" :size="96" />
  </div>
</template>
```

## 下拉菜单、气泡弹出框与顶部通知（DropdownMenu & Popover & Notify）

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import {
  WmButton,
  WmDropdownItem,
  WmDropdownMenu,
  WmPopover,
  WmSpace,
  showNotify,
  showToast
} from 'w-design-mobile'

const sort = ref('default')
const category = ref('all')
const showPop = ref(false)
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
    <WmDropdownMenu>
      <WmDropdownItem
        v-model="category"
        :options="[
          { text: '全部商品', value: 'all' },
          { text: '新款上架', value: 'new' },
          { text: '热销榜单', value: 'hot' }
        ]"
      />
      <WmDropdownItem
        v-model="sort"
        :options="[
          { text: '默认排序', value: 'default' },
          { text: '销量优先', value: 'sales' },
          { text: '价格升序', value: 'price' }
        ]"
      />
    </WmDropdownMenu>

    <WmSpace>
      <WmPopover
        v-model:show="showPop"
        :actions="[{ text: '扫一扫', icon: 'scan' }, { text: '分享好友', icon: 'share' }]"
        @select="(a) => showToast(a.text)"
      >
        <template #reference>
          <WmButton type="primary" size="small">气泡菜单 Popover</WmButton>
        </template>
      </WmPopover>

      <WmButton
        type="success"
        size="small"
        @click="showNotify({ type: 'success', message: '订单状态已更新' })"
      >
        顶部通知 Notify
      </WmButton>
    </WmSpace>
  </div>
</template>
```

## 日期时间选择与分类选择（DatePicker & TimePicker & TreeSelect）

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmDatePicker, WmTimePicker, WmTreeSelect, showToast } from 'w-design-mobile'

const date = ref(['2026', '12', '25'])
const time = ref(['14', '30'])
const navIdx = ref(0)
const activeCity = ref(1)
const treeItems = [
  {
    text: '浙江',
    children: [
      { id: 1, text: '杭州' },
      { id: 2, text: '宁波' }
    ]
  },
  {
    text: '江苏',
    children: [
      { id: 3, text: '南京' },
      { id: 4, text: '苏州' }
    ]
  }
]
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
    <WmDatePicker v-model="date" @confirm="(v) => showToast(v.join('-'))" />
    <WmTimePicker v-model="time" @confirm="(v) => showToast(v.join(':'))" />
    <WmTreeSelect
      v-model:main-active-index="navIdx"
      v-model:active-id="activeCity"
      :items="treeItems"
      :height="160"
    />
  </div>
</template>
```

## 商品卡片与图片预览（Card & ImagePreview）

```vue preview
<script setup lang="ts">
import { WmButton, WmCard, WmTag, showImagePreview } from 'w-design-mobile'

const cover = 'https://picsum.photos/seed/wdesign/240/240'
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px;">
    <WmCard
      :thumb="cover"
      tag="热卖"
      title="W Design Pro 无线降噪耳机"
      desc="支持空间音频与 40 小时超长续航"
      price="1299.00"
      origin-price="1599.00"
      num="1"
    >
      <template #tags>
        <WmTag plain type="primary">自营</WmTag>
        <WmTag plain type="danger">满减</WmTag>
      </template>
      <template #footer>
        <WmButton size="mini" @click="showImagePreview([cover])">查看大图</WmButton>
      </template>
    </WmCard>
  </div>
</template>
```
