# Uploader 文件上传

文件选择上传和拖拽上传控件，支持多选、格式过滤与提示文案。

## 基础用法与拖拽上传

```vue preview
<script setup lang="ts">
import { WUploader, WButton } from 'w-design-vue'
</script>

<template>
  <div class="demo-col">
    <WUploader accept="image/*,.pdf" multiple tips="支持图片与 PDF 文件，单文件不超过 10MB">
      <WButton type="primary">点击选择文件</WButton>
    </WUploader>

    <WUploader drag multiple tips="将文件拖拽到此处，或点击上传" />
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
```

## 监听文件变化

`change` 会返回本次文件和当前文件集合。生产环境通常在回调中调用上传服务，并将上传状态与业务表单状态关联。

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WUploader, WButton } from 'w-design-vue'

const selectedNames = ref<string[]>([])
const onChange = (_file: unknown, files: Array<{ name?: string }>) => {
  selectedNames.value = files.map((file) => file.name ?? '未命名文件')
}
</script>

<template>
  <div class="upload-demo">
    <WUploader accept="image/*" multiple @change="onChange">
      <WButton type="primary">选择素材图片</WButton>
    </WUploader>
    <p role="status" aria-live="polite">{{ selectedNames.length ? `已选择：${selectedNames.join('、')}` : '尚未选择文件' }}</p>
  </div>
</template>

<style scoped>
.upload-demo { display: grid; gap: 8px; }
.upload-demo p { margin: 0; color: var(--w-text-secondary, #6b7280); }
</style>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| url | `string` | `''` | 上传接口地址 |
| multiple | `boolean` | `false` | 是否支持多选文件 |
| accept | `string` | `'*'` | 接受的文件类型 |
| drag | `boolean` | `false` | 是否启用拖拽上传 |
| disabled | `boolean` | `false` | 是否禁用 |
| show-remove | `boolean` | `true` | 是否显示移除按钮 |
| tips | `string` | `''` | 提示说明文字 |
| file-list | `any[]` | `[]` | 受控文件列表 |
| default-file-list | `any[]` | `[]` | 默认文件列表 |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| change | 文件状态变化时触发 | `(file, files)` |

## Slots

| 名称 | 说明 |
|------|------|
| default | 自定义上传触发按钮（`drag` 为 `false` 时生效） |
