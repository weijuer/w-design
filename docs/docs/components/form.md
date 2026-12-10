# Form 表单

具有数据收集、校验和提交功能的表单，支持多种布局方式、字段级校验规则与整体禁用态。

## 基础校验与提交

```vue preview
<script setup lang="ts">
import { reactive, ref } from 'vue'
import { WForm, WFormItem, WInput, WButton, message } from 'w-design-vue'

const formRef = ref()
const form = reactive({
  username: '',
  email: ''
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' as const },
    { min: 3, max: 12, message: '用户名长度应为 3 到 12 个字符', trigger: 'blur' as const }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' as const },
    { type: 'email' as const, message: '请输入正确的邮箱格式', trigger: 'blur' as const }
  ]
}

const onSubmit = async () => {
  const valid = await formRef.value?.validate()
  if (valid) {
    message.success(`提交成功：${form.username} (${form.email})`)
  } else {
    message.warning('请先修正表单中的错误项')
  }
}

const onReset = () => {
  formRef.value?.resetFields()
}
</script>

<template>
  <WForm ref="formRef" :model="form" :rules="rules" label-width="88px">
    <WFormItem label="用户名" prop="username">
      <WInput v-model="form.username" placeholder="3-12 位字符" autocomplete="username" />
    </WFormItem>
    <WFormItem label="邮箱" prop="email">
      <WInput v-model="form.email" placeholder="you@example.com" autocomplete="email" />
    </WFormItem>
    <WFormItem>
      <div class="demo-actions">
        <WButton type="primary" @click="onSubmit">立即提交</WButton>
        <WButton @click="onReset">重置表单</WButton>
      </div>
    </WFormItem>
  </WForm>
</template>

<style scoped>
.demo-actions {
  display: flex;
  gap: 8px;
}
</style>
```

## 布局切换与表单禁用

```vue preview
<script setup lang="ts">
import { reactive, ref } from 'vue'
import { WForm, WFormItem, WInput, WButton, WSwitch } from 'w-design-vue'

const layout = ref<'horizontal' | 'vertical' | 'inline'>('vertical')
const disabled = ref(false)
const form = reactive({
  project: 'W.Design Vue',
  owner: 'Frontend Team'
})
</script>

<template>
  <div class="demo-col">
    <div class="demo-toolbar">
      <div class="demo-tabs">
        <WButton
          v-for="item in ['horizontal', 'vertical', 'inline'] as const"
          :key="item"
          size="small"
          :type="layout === item ? 'primary' : 'default'"
          @click="layout = item"
        >
          {{ item }}
        </WButton>
      </div>
      <div class="demo-switch">
        <span>禁用整表：</span>
        <WSwitch v-model="disabled" type="primary" />
      </div>
    </div>

    <WForm :model="form" :layout="layout" :disabled="disabled" label-width="84px">
      <WFormItem label="项目名" prop="project">
        <WInput v-model="form.project" />
      </WFormItem>
      <WFormItem label="负责人" prop="owner">
        <WInput v-model="form.owner" />
      </WFormItem>
    </WForm>
  </div>
</template>

<style scoped>
.demo-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.demo-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.demo-tabs {
  display: flex;
  gap: 8px;
}
.demo-switch {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
</style>
```

## Props

### WForm Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| model | `Record<string, any>` | `{}` | 表单数据对象 |
| rules | `FormRules` | `{}` | 表单校验规则（支持 `required`、`min`、`max`、`pattern`、`type`、`validator`） |
| layout | `'horizontal' \| 'vertical' \| 'inline'` | `'horizontal'` | 表单布局方式 |
| label-width | `string \| number` | `'100px'` | 标签宽度 |
| label-align | `'left' \| 'right'` | `'right'` | 标签对齐方式 |
| disabled | `boolean` | `false` | 是否禁用整个表单 |

### WFormItem Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| label | `string` | `''` | 字段标签文本 |
| prop | `string` | `''` | 对应 `model` 的字段名 |
| required | `boolean` | `false` | 是否必填（自动显示星号） |

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
| submit | 提交表单时触发 | `(event: Event)` |
| validate | 任一表单项校验后触发 | `(prop: string, isValid: boolean, message: string)` |

## Expose Methods

| 方法名 | 说明 | 参数 |
|--------|------|------|
| validate | 校验整个表单 | `() => Promise<boolean>` |
| validateField | 校验指定字段 | `(prop: string) => Promise<boolean>` |
| resetFields | 重置字段值与校验状态 | `() => void` |
| clearValidate | 清除校验提示 | `(props?: string \| string[]) => void` |
