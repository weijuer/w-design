# Toast & Dialog 轻提示与弹窗

支持组件标签与函数式调用（`showToast`、`showSuccessToast`、`showFailToast`、`showLoadingToast`、`showDialog`、`showConfirmDialog`），内置多位置展示与防穿透点击锁定。

## 函数式轻提示与弹窗

```vue preview
<script setup lang="ts">
import {
  WmButton,
  showConfirmDialog,
  showDialog,
  showFailToast,
  showLoadingToast,
  showSuccessToast,
  showToast
} from 'w-design-mobile'

const onConfirm = () => {
  showConfirmDialog({
    title: '操作确认',
    message: '确定要删除这条记录吗？'
  })
    .then(() => showSuccessToast('已确认'))
    .catch(() => showToast('已取消'))
}
</script>

<template>
  <div style="max-width: 390px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px;">
    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
      <WmButton type="primary" @click="showToast('文字提示')">文字提示</WmButton>
      <WmButton type="success" @click="showSuccessToast('操作成功')">成功提示</WmButton>
      <WmButton type="danger" @click="showFailToast('操作失败')">失败提示</WmButton>
      <WmButton @click="showLoadingToast({ message: '加载中...', forbidClick: true })">加载中（防穿透）</WmButton>
    </div>
    <div style="display: flex; flex-wrap: wrap; gap: 8px;">
      <WmButton plain @click="showToast({ message: '顶部提示', position: 'top' })">顶部提示</WmButton>
      <WmButton plain @click="showToast({ message: '底部提示', position: 'bottom' })">底部提示</WmButton>
      <WmButton @click="showDialog({ title: '系统公告', message: '支持暗黑模式与 Liquid Glass 质感。' })">消息弹窗</WmButton>
      <WmButton type="warning" @click="onConfirm">确认弹窗</WmButton>
    </div>
  </div>
</template>
```

## API 参考

### ToastOptions

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `type` | 提示类型 | `'text' \| 'loading' \| 'success' \| 'fail'` | `'text'` |
| `message` | 文本内容 | `string \| number` | `''` |
| `position` | 展示位置 | `'top' \| 'middle' \| 'bottom'` | `'middle'` |
| `duration` | 展示时长（ms），`0` 不自动关闭 | `number` | `2000` |
| `forbidClick` | 是否禁止背景点击穿透 | `boolean` | `false` |
