# 电商与高级组件 Commerce & Advanced

面向移动电商、安全支付、分类索引、内容展示与防伪水印的高级业务组件，均内置暗黑模式与 Liquid Glass 液态玻璃质感支持。

## 密码输入框与数字键盘

配合 `WmPasswordInput` 与 `WmNumberKeyboard` 实现安全支付密码、验证码录入场景。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmNumberKeyboard, WmPasswordInput } from 'w-design-mobile'

const code = ref('12')
const showKeyboard = ref(false)

const onInput = (key: string) => {
  if (code.value.length < 6) {
    code.value += key
  }
}

const onDelete = () => {
  code.value = code.value.slice(0, -1)
}
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; padding: 12px;">
    <WmPasswordInput
      :value="code"
      :focused="showKeyboard"
      info="密码为 6 位数字"
      @focus="showKeyboard = true"
    />
    <WmNumberKeyboard
      v-model:show="showKeyboard"
      title="安全键盘"
      extra-key="."
      @input="onInput"
      @delete="onDelete"
    />
  </div>
</template>
```

## 侧边导航与索引栏

适用于商城分类切换（`WmSidebar`）与城市/通讯录字母索引（`WmIndexBar`）。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmCell, WmIndexAnchor, WmIndexBar, WmSidebar, WmSidebarItem } from 'w-design-mobile'

const activeCategory = ref(0)
const categories = ['热门推荐', '数码影音', '家居生活', '运动户外']
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; padding: 12px;">
    <div style="display: flex; border: 1px solid var(--wm-border-color, #ebedf0); border-radius: 10px; overflow: hidden; height: 180px;">
      <WmSidebar v-model="activeCategory">
        <WmSidebarItem title="热门推荐" dot />
        <WmSidebarItem title="数码影音" badge="8" />
        <WmSidebarItem title="家居生活" />
        <WmSidebarItem title="运动户外" disabled />
      </WmSidebar>
      <div style="flex: 1; padding: 16px; font-size: 14px;">
        当前分类：<strong>{{ categories[activeCategory] }}</strong>
      </div>
    </div>

    <div style="height: 180px; overflow-y: auto; border: 1px solid var(--wm-border-color, #ebedf0); border-radius: 10px;">
      <WmIndexBar :index-list="['A', 'B', 'C']">
        <WmIndexAnchor index="A" />
        <WmCell title="安庆" />
        <WmCell title="鞍山" />
        <WmIndexAnchor index="B" />
        <WmCell title="北京" />
        <WmCell title="保定" />
        <WmIndexAnchor index="C" />
        <WmCell title="成都" />
      </WmIndexBar>
    </div>
  </div>
</template>
```

## 文本省略、高亮与分页

`WmTextEllipsis` 支持多行折叠展开，`WmHighlight` 支持关键词高亮，`WmPagination` 提供轻量移动端分页。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WmHighlight, WmPagination, WmTextEllipsis } from 'w-design-mobile'

const page = ref(1)
const longText =
  'W Design Mobile 是一套面向企业级移动应用的高颜值组件库，全面支持 Liquid Glass 液态玻璃质感、暗黑模式自适应、安全区适配与无障碍访问。'
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 14px; padding: 12px;">
    <WmTextEllipsis :content="longText" :rows="2" />
    <div style="font-size: 14px; line-height: 1.6;">
      <WmHighlight
        :keywords="['Liquid Glass', '暗黑模式']"
        source-string="支持 Liquid Glass 质感与暗黑模式自动切换。"
      />
    </div>
    <WmPagination v-model="page" :page-count="5" />
  </div>
</template>
```

## 商品动作栏、订单提交栏与分享面板

电商详情与结算页常用的 `WmActionBar`、`WmSubmitBar` 与 `WmShareSheet`。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import {
  WmActionBar,
  WmActionBarButton,
  WmActionBarIcon,
  WmButton,
  WmShareSheet,
  WmSubmitBar,
  showToast
} from 'w-design-mobile'

const showShare = ref(false)
const shareOptions = [
  { name: '微信', icon: 'message' },
  { name: '复制链接', icon: 'link' },
  { name: '分享海报', icon: 'image' },
  { name: '二维码', icon: 'scan' }
]
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 14px; padding: 12px;">
    <WmButton type="primary" block @click="showShare = true">打开分享面板</WmButton>

    <WmActionBar :safe-area-inset-bottom="false" style="position: static;">
      <WmActionBarIcon icon="message" text="客服" dot />
      <WmActionBarIcon icon="cart" text="购物车" badge="5" />
      <WmActionBarButton type="warning" text="加入购物车" @click="showToast('已加入购物车')" />
      <WmActionBarButton type="danger" text="立即购买" @click="showToast('跳转确认订单')" />
    </WmActionBar>

    <WmSubmitBar
      :price="3050"
      tip="使用优惠券立减 ¥15.00"
      :safe-area-inset-bottom="false"
      style="position: static;"
      @submit="showToast('订单提交成功')"
    />

    <WmShareSheet
      v-model:show="showShare"
      :options="shareOptions"
      @select="(opt) => { showToast(`已选择：${opt.name}`); showShare = false }"
    />
  </div>
</template>
```

## 水印与悬浮气泡

`WmWatermark` 为容器或全页添加防伪水印，`WmFloatingBubble` 支持触控拖拽与自动磁吸贴边。

```vue preview
<script setup lang="ts">
import { WmFloatingBubble, WmWatermark, showToast } from 'w-design-mobile'
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; position: relative; height: 220px; border: 1px solid var(--wm-border-color, #ebedf0); border-radius: 12px; overflow: hidden;">
    <WmWatermark content="W Design Mobile">
      <div style="padding: 20px; font-size: 14px; line-height: 1.7;">
        <p>容器内已叠加斜向防伪水印。</p>
        <p>右下角可拖拽悬浮气泡支持磁吸贴边。</p>
      </div>
    </WmWatermark>
    <WmFloatingBubble
      axis="xy"
      magnetic="x"
      icon="message"
      style="position: absolute;"
      @click="showToast('联系在线客服')"
    />
  </div>
</template>
```

## API 参考

### WmPasswordInput Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| value | 密码值 | `string` | `''` |
| length | 密码长度 | `number` | `6` |
| gutter | 格子间距（px） | `number` | `0` |
| mask | 是否隐藏密码内容 | `boolean` | `true` |
| focused | 是否处于聚焦状态 | `boolean` | `false` |
| info | 输入框下方提示文案 | `string` | `''` |
| errorInfo | 输入框下方错误提示 | `string` | `''` |

### WmSubmitBar Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| price | 金额（单位：分） | `number` | `0` |
| label | 金额左侧文案 | `string` | `'合计：'` |
| buttonText | 按钮文字 | `string` | `'提交订单'` |
| currency | 货币符号 | `string` | `'¥'` |
| tip | 顶部提示文案 | `string` | `''` |
| loading | 是否显示加载状态 | `boolean` | `false` |
| disabled | 是否禁用按钮 | `boolean` | `false` |
| glass | 是否开启 Liquid Glass 质感 | `boolean` | `true` |

### WmFloatingBubble Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| axis | 允许拖拽方向 | `'x' \| 'y' \| 'xy' \| 'lock'` | `'y'` |
| magnetic | 磁吸方向 | `'' \| 'x' \| 'y'` | `'x'` |
| icon | 图标名称 | `string` | `'message'` |
| gap | 距屏幕边缘间距 | `number` | `24` |
| glass | 是否开启 Liquid Glass 质感 | `boolean` | `true` |
