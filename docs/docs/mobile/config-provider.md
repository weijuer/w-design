# ConfigProvider 全局配置

用于统一配置移动端应用的主题模式（明暗切换）、品牌色定制与 Liquid Glass 质感。

## 主题定制与暗黑模式

```vue preview
<template>
  <div style="max-width: 390px; margin: 0 auto; border: 1px solid var(--w-border-color, #e5e7eb); border-radius: 16px; overflow: hidden;">
    <WmConfigProvider :theme="isDark ? 'dark' : 'light'" :theme-overrides="{ primaryColor }">
      <div style="padding: 16px; background: var(--w-bg-color);">
        <WmCellGroup inset title="外观配置">
          <WmCell title="暗黑模式">
            <template #value><WmSwitch v-model="isDark" /></template>
          </WmCell>
          <WmCell title="品牌主色">
            <template #value>
              <div style="display: flex; gap: 8px; justify-content: flex-end;">
                <WmButton size="mini" @click="primaryColor = '#4827ec'">紫</WmButton>
                <WmButton size="mini" @click="primaryColor = '#1677ff'">蓝</WmButton>
                <WmButton size="mini" @click="primaryColor = '#07c160'">绿</WmButton>
              </div>
            </template>
          </WmCell>
        </WmCellGroup>
        <div style="padding: 16px 0 0;">
          <WmButton type="primary" round block>主题主按钮</WmButton>
        </div>
      </div>
    </WmConfigProvider>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { WmButton, WmCell, WmCellGroup, WmConfigProvider, WmSwitch } from 'w-design-mobile'

const isDark = ref(false)
const primaryColor = ref('#4827ec')
</script>
```

## Props

| 参数 | 说明 | 类型 | 默认值 |
|---|---|---|---|
| `theme` | 主题模式 | `'light' \| 'dark' \| 'auto'` | `'light'` |
| `themeOverrides` | CSS 变量主题覆盖 | `MobileThemeOverrides` | `undefined` |
| `glass` | 全局启用液态玻璃 | `boolean` | `false` |
| `zIndex` | 基础层级 | `number` | `2000` |
