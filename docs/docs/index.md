# W Design Vue

面向企业级中后台、品牌官网与移动端 H5 的 **Vue 3 + TypeScript** 设计系统与组件库，融合 **Liquid Glass 液态玻璃质感**、**三层 Design Tokens** 与 **实时动态换肤**。

<div class="w-hero-bento">
  <div class="w-hero-card">
    <span class="w-hero-card__eyebrow">60+ PC 组件</span>
    <h3 class="w-hero-card__title">W Design Vue</h3>
    <p class="w-hero-card__desc">覆盖基础、表单、数据展示、导航与浮层，支持函数式调用与白标前缀定制。</p>
  </div>
  <div class="w-hero-card">
    <span class="w-hero-card__eyebrow">55+ 移动端组件</span>
    <h3 class="w-hero-card__title">W Design Mobile</h3>
    <p class="w-hero-card__desc">对标 Vant 4，支持 Touch 手势、底部安全区、暗黑模式与右侧 iframe 真机预览。</p>
  </div>
  <div class="w-hero-card">
    <span class="w-hero-card__eyebrow">Liquid Glass</span>
    <h3 class="w-hero-card__title">三层 Design Tokens</h3>
    <p class="w-hero-card__desc">基于 <code>color-mix(in oklab, ...)</code> 派生语义色，支持 5 套预设皮肤与高对比度模式。</p>
  </div>
</div>

## 交互体验预览

直观感受 **滑动分段控制器（`WSegmented`）**、**Liquid Glass 液态玻璃按钮** 与 **实时主题联动**：

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WAvatar, WBadge, WButton, WChip, WMessage, WProgress, WSegmented, WSwitch } from 'w-design-vue'

const mode = ref('glass')
const enabled = ref(true)
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
      <WSegmented
        v-model="mode"
        :options="[
          { label: 'Liquid Glass', value: 'glass' },
          { label: 'Semantic UI', value: 'semantic' },
          { label: 'Dark Ready', value: 'dark' }
        ]"
      />
      <div style="display: flex; align-items: center; gap: 10px;">
        <WSwitch v-model="enabled" />
        <WBadge :value="8">
          <WAvatar name="WD" />
        </WBadge>
      </div>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center;">
      <WButton type="primary" @click="WMessage.success('W Design Vue 已就绪')">Primary</WButton>
      <WButton type="success" @click="WMessage.info('支持函数式调用')">Success</WButton>
      <WButton glass @click="WMessage.success('Liquid Glass 质感')">Liquid Glass</WButton>
      <WChip theme="primary">Design Tokens</WChip>
      <WChip theme="success">SSR Safe</WChip>
    </div>

    <WProgress :percentage="enabled ? 78 : 36" />
  </div>
</template>
```

## 快速开始

### 安装

```bash
pnpm add w-design-vue
```

### 全量注册与白标前缀

```ts
import { createApp } from 'vue'
import App from './App.vue'
import WDesignVue from 'w-design-vue'
import 'w-design-vue/dist/index.css'

const app = createApp(App)
app.use(WDesignVue, { prefix: 'W' })
app.mount('#app')
```

### 按需自动引入（Vite）

```ts
import Components from 'unplugin-vue-components/vite'
import { WDesignVueResolver } from 'w-design-vue/resolver'

export default {
  plugins: [
    Components({
      resolvers: [WDesignVueResolver()]
    })
  ]
}
```
