# W Design Mobile（移动端组件库）

`w-design-mobile` 是面向企业级移动 Web 与混合应用的 **Vue 3** 组件库，采用 **`Wm` 组件前缀** 与 **`wm-` 样式前缀**，在设计风格与工程规范上与 `w-design-vue` 保持同源。

## 核心卖点

- **Liquid Glass 液态玻璃**：`WmButton`、`WmPopup`、`WmNavBar`、`WmTabbar`、`WmActionBar`、`WmSubmitBar`、`WmFloatingBubble`、`WmShareSheet` 等原生支持 `glass` 磨砂质感。
- **动态换肤与暗黑模式**：通过 `WmConfigProvider` 运行时切换 `theme="dark"` 与 `themeOverrides`（支持右上角模拟手机内置深浅色实时预览）。
- **移动端原生手势与安全区**：内置 Touch 下拉刷新、左滑单元格、磁吸悬浮气泡与 `env(safe-area-inset-bottom)` 全面屏底部安全区适配。
- **函数式 API**：支持 `showToast`、`showSuccessToast`、`showFailToast`、`showDialog`、`showConfirmDialog` 等命令式调用。
- **白标前缀与按需引入**：支持 `{ prefix: 'Wm' }` 白标注册与 `WDesignMobileResolver` 自动按需引入。

## 多端与小程序兼容性说明

> [!IMPORTANT]
> 当前 `w-design-mobile` 基于 **Vue 3 浏览器 DOM**（HTML 标签、DOM 事件、`Teleport` 与 CSS Custom Properties）实现，不同运行环境兼容性如下：

| 运行环境 | 支持情况 | 说明 |
|---|---|---|
| 移动端 H5 / PWA | ✅ 完全支持 | 原生开箱即用，支持 Touch 手势、安全区与 Liquid Glass |
| 混合 App（Capacitor / Cordova / 内嵌 WebView） | ✅ 完全支持 | 与标准移动浏览器一致 |
| 微信小程序 `<web-view>` 内嵌 H5 | ✅ 完全支持 | 可直接通过 `<web-view>` 加载基于 `w-design-mobile` 构建的 H5 页面 |
| 原生微信小程序（WXML/WXSS） / uni-app `mp-weixin` / Taro 小程序端 | ⚠️ 暂不直接支持 | 原生小程序无浏览器 DOM 与 `Teleport`，无法直接编译当前 DOM 组件；若需原生小程序端，需后续基于统一 Design Tokens 抽象 `view`/`text` 跨端适配层 |

## 安装与引入

```bash
pnpm add w-design-mobile
```

### 全量注册与自定义前缀

```ts
import { createApp } from 'vue'
import WDesignMobile from 'w-design-mobile'
import 'w-design-mobile/style.css'

const app = createApp(App)
// 默认注册 Wm* 前缀；也可传入 prefix 进行白标定制
app.use(WDesignMobile, { prefix: 'Wm' })
```

### 按需自动引入（Resolver）

```ts
import Components from 'unplugin-vue-components/vite'
import { WDesignMobileResolver } from 'w-design-mobile/resolver'

Components({
  resolvers: [WDesignMobileResolver()]
})
```

## 移动端综合演示

```vue preview
<template>
  <div style="max-width: 390px; margin: 0 auto; border: 8px solid #1e293b; border-radius: 28px; overflow: hidden; background: var(--w-fill-light, #f7f8fa);">
    <WmNavBar title="W.Mobile 商城" left-text="返回" left-arrow right-text="分享" :fixed="false" />
    <WmNoticeBar text="企业级移动端组件库已全面上线，支持暗黑主题与 Liquid Glass 液态玻璃。" mode="closeable" />
    <WmSearch v-model="keyword" placeholder="搜索组件或商品" show-action />
    <WmCellGroup inset title="基础交互" style="margin-top: 8px;">
      <WmCell title="单元格标题" value="内容" is-link />
      <WmCell title="消息通知" label="开启后接收实时推送">
        <template #value>
          <WmSwitch v-model="checked" />
        </template>
      </WmCell>
    </WmCellGroup>
    <div style="padding: 16px;">
      <WmButton type="primary" round block @click="onSubmit">立即体验</WmButton>
    </div>
    <WmTabbar v-model="activeTab" :fixed="false">
      <WmTabbarItem :name="0" icon="home">首页</WmTabbarItem>
      <WmTabbarItem :name="1" icon="appstore" badge="5">分类</WmTabbarItem>
      <WmTabbarItem :name="2" icon="user" dot>我的</WmTabbarItem>
    </WmTabbar>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  WmButton,
  WmCell,
  WmCellGroup,
  WmNavBar,
  WmNoticeBar,
  WmSearch,
  WmSwitch,
  WmTabbar,
  WmTabbarItem,
  showToast
} from 'w-design-mobile'

const keyword = ref('')
const checked = ref(true)
const activeTab = ref(0)

const onSubmit = () => {
  showToast({ type: 'success', message: '欢迎使用 W Design Mobile' })
}
</script>
```
