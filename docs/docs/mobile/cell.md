# Cell 单元格

列表中的单个展示项，常与 `WmCellGroup` 搭配使用，支持卡片式分组（`inset`）、图标、描述信息（`label`）、右侧箭头与点击反馈。

## 基础与卡片分组用法

```vue preview
<script setup lang="ts">
import { WmCell, WmCellGroup, WmTag, showToast } from 'w-design-mobile'
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px;">
    <WmCellGroup title="基础列表">
      <WmCell title="单元格" value="内容" />
      <WmCell title="必填项" value="已填写" required />
      <WmCell title="可点击反馈" value="点击触发" clickable @click="showToast('点击了单元格')" />
    </WmCellGroup>

    <WmCellGroup inset title="圆角卡片分组">
      <WmCell title="个人资料" icon="user" value="去完善" is-link />
      <WmCell title="消息通知" label="开启后接收订单与活动提醒" center>
        <template #value>
          <WmTag type="primary" round>已开启</WmTag>
        </template>
      </WmCell>
    </WmCellGroup>
  </div>
</template>
```

## API 参考

### WmCell Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `title` | 左侧标题 | `string \| number` | `''` |
| `value` | 右侧内容 | `string \| number` | `''` |
| `label` | 标题下方的描述信息 | `string` | `''` |
| `icon` | 左侧图标名称 | `string` | `''` |
| `isLink` | 是否展示右侧箭头并开启点击反馈 | `boolean` | `false` |
| `clickable` | 是否开启点击反馈 | `boolean` | `false` |
| `center` | 是否使内容垂直居中 | `boolean` | `false` |
| `required` | 是否显示表单必填星号 | `boolean` | `false` |
| `border` | 是否显示内边框 | `boolean` | `true` |
