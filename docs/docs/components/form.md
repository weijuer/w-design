# Form 表单

具有数据收集、校验和提交功能的表单，支持多种布局方式、字段级校验规则与整体禁用态。

## 基础校验与完整输入组件

集成 `WInput`、`WSelect`、`WInputNumber`、`WRadioGroup`、`WCheckboxGroup`、`WSwitch` 与 `WTextarea` 等完整表单控件，支持统一校验与重置。

```vue preview
<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  WForm,
  WFormItem,
  WInput,
  WSelect,
  WInputNumber,
  WRadioGroup,
  WRadio,
  WCheckboxGroup,
  WCheckbox,
  WSwitch,
  WTextarea,
  WButton,
  message
} from 'w-design-vue'

const formRef = ref()
const form = reactive({
  username: '',
  email: '',
  state: '',
  age: 18,
  role: 'dev',
  skills: [] as string[],
  subscribe: true,
  bio: ''
})

const stateOptions = [
  { label: 'California', value: 'ca' },
  { label: 'New York', value: 'ny' },
  { label: 'Texas', value: 'tx' },
  { label: 'Washington', value: 'wa' }
]

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' as const },
    { min: 3, max: 12, message: '用户名长度应为 3 到 12 个字符', trigger: 'blur' as const }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' as const },
    { type: 'email' as const, message: '请输入正确的邮箱格式', trigger: 'blur' as const }
  ],
  state: [
    { required: true, message: '请在列表中选择一项。', trigger: 'change' as const }
  ],
  role: [
    { required: true, message: '请选择角色定位', trigger: 'change' as const }
  ],
  skills: [
    { required: true, message: '请至少选择一项技术栈', trigger: 'change' as const }
  ],
  bio: [
    { required: true, message: '请填写个人简介', trigger: 'blur' as const },
    { min: 6, message: '个人简介不少于 6 个字符', trigger: 'blur' as const }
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
  <WForm ref="formRef" :model="form" :rules="rules" label-width="96px">
    <WFormItem label="用户名" prop="username">
      <WInput v-model="form.username" placeholder="3-12 位字符" autocomplete="username" />
    </WFormItem>
    <WFormItem label="邮箱" prop="email">
      <WInput v-model="form.email" placeholder="you@example.com" autocomplete="email" />
    </WFormItem>
    <WFormItem label="所在地区" prop="state">
      <WSelect v-model="form.state" placeholder="请选择地区" :options="stateOptions" />
    </WFormItem>
    <WFormItem label="年龄" prop="age">
      <WInputNumber v-model="form.age" :min="1" :max="120" />
    </WFormItem>
    <WFormItem label="角色定位" prop="role">
      <WRadioGroup v-model="form.role" orientation="horizontal" type="primary">
        <WRadio value="dev">研发工程师</WRadio>
        <WRadio value="pm">产品经理</WRadio>
        <WRadio value="design">UI 设计师</WRadio>
      </WRadioGroup>
    </WFormItem>
    <WFormItem label="技术栈" prop="skills">
      <WCheckboxGroup v-model="form.skills" orientation="horizontal" type="primary">
        <WCheckbox value="vue">Vue 3</WCheckbox>
        <WCheckbox value="ts">TypeScript</WCheckbox>
        <WCheckbox value="vite">Vite</WCheckbox>
      </WCheckboxGroup>
    </WFormItem>
    <WFormItem label="接收通知" prop="subscribe">
      <WSwitch v-model="form.subscribe" type="primary" />
    </WFormItem>
    <WFormItem label="个人简介" prop="bio">
      <WTextarea v-model="form.bio" placeholder="请输入不少于 6 字的简介..." rows="3" show-count :maxlength="120" />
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

## 动态增减表单项与嵌套路径校验

支持 `v-for` 动态增减字段以及 `contacts.0.value` 形式的嵌套路径校验。

```vue preview
<script setup lang="ts">
import { reactive, ref } from 'vue'
import { WForm, WFormItem, WInput, WButton, message } from 'w-design-vue'

const dynamicFormRef = ref()
const dynamicForm = reactive({
  contacts: [{ key: 1, value: '' }]
})

let seed = 2
const addContact = () => {
  dynamicForm.contacts.push({ key: seed++, value: '' })
}

const removeContact = (index: number) => {
  if (dynamicForm.contacts.length > 1) {
    dynamicForm.contacts.splice(index, 1)
  }
}

const validateDynamic = async () => {
  const valid = await dynamicFormRef.value?.validate()
  if (valid) {
    message.success('动态表单校验通过')
  } else {
    message.warning('请完善所有必填联系方式')
  }
}
</script>

<template>
  <WForm ref="dynamicFormRef" :model="dynamicForm" label-width="96px">
    <WFormItem
      v-for="(item, index) in dynamicForm.contacts"
      :key="item.key"
      :label="`联系方式 ${index + 1}`"
      :prop="`contacts.${index}.value`"
      :rules="[{ required: true, message: '请输入联系方式', trigger: 'blur' }]"
    >
      <div class="dynamic-row">
        <WInput v-model="item.value" placeholder="手机号或邮箱" />
        <WButton v-if="dynamicForm.contacts.length > 1" size="small" @click="removeContact(index)">删除</WButton>
      </div>
    </WFormItem>
    <WFormItem>
      <div class="demo-actions">
        <WButton @click="addContact">新增联系方式</WButton>
        <WButton type="primary" @click="validateDynamic">校验提交</WButton>
      </div>
    </WFormItem>
  </WForm>
</template>

<style scoped>
.dynamic-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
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
