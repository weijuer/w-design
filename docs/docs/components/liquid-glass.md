# LiquidGlass 液态玻璃

三层渐进式液态玻璃光学表面容器：默认支持指针动态高光（CSS + `useLiquidLight`），在 Chromium 下支持 SVG `<feDisplacementMap>` 实时折射增强，并支持可选的 WebGL SDF 着色器色散与菲涅尔高光渲染。

## 三种光学模式（CSS / SVG 折射 / WebGL）

```vue preview
<script setup lang="ts">
import { ref } from 'vue'
import { WLiquidGlassSurface, WButton, WSpace } from 'w-design-vue'

const mode = ref<'css' | 'refraction' | 'webgl'>('refraction')
</script>

<template>
  <div class="glass-demo-stage">
    <div class="glass-demo-bg" aria-hidden="true">
      <div class="orb orb-1" />
      <div class="orb orb-2" />
      <div class="orb orb-3" />
    </div>

    <div class="glass-demo-controls">
      <WSpace :size="8">
        <WButton
          size="small"
          :type="mode === 'css' ? 'primary' : 'default'"
          @click="mode = 'css'"
        >
          CSS 动态光
        </WButton>
        <WButton
          size="small"
          :type="mode === 'refraction' ? 'primary' : 'default'"
          @click="mode = 'refraction'"
        >
          SVG 折射
        </WButton>
        <WButton
          size="small"
          :type="mode === 'webgl' ? 'primary' : 'default'"
          @click="mode = 'webgl'"
        >
          WebGL 着色器
        </WButton>
      </WSpace>
    </div>

    <WLiquidGlassSurface :mode="mode" elevated radius="18px" class="glass-card">
      <div class="glass-card-inner">
        <div class="glass-card-title">W.Design Liquid Glass ({{ mode }})</div>
        <p class="glass-card-desc">
          移动鼠标即可驱动高光与折射方向变化；Safari / Firefox 与减透明度模式下自动平滑降级为纯 CSS 表面。
        </p>
      </div>
    </WLiquidGlassSurface>
  </div>
</template>

<style scoped>
.glass-demo-stage {
  position: relative;
  padding: 28px 20px;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: linear-gradient(135deg, rgba(72, 39, 236, 0.14), rgba(24, 144, 255, 0.14));
}

.glass-demo-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.orb {
  position: absolute;
  border-radius: 9999px;
  filter: blur(18px);
}

.orb-1 {
  width: 140px;
  height: 140px;
  top: -24px;
  left: 12%;
  background: rgba(72, 39, 236, 0.55);
}

.orb-2 {
  width: 120px;
  height: 120px;
  bottom: -20px;
  right: 16%;
  background: rgba(82, 196, 26, 0.45);
}

.orb-3 {
  width: 96px;
  height: 96px;
  top: 32%;
  left: 52%;
  background: rgba(250, 173, 20, 0.45);
}

.glass-demo-controls {
  position: relative;
  z-index: 2;
}

.glass-card {
  position: relative;
  z-index: 2;
}

.glass-card-inner {
  padding: 20px 24px;
}

.glass-card-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--w-text-color, #0f172a);
  margin-bottom: 6px;
}

.glass-card-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--w-text-secondary, #64748b);
}
</style>
```

## Props

### WLiquidGlassSurface Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| mode | `'css' \| 'refraction' \| 'webgl'` | `'refraction'` | 光学渲染模式；`refraction` 在 Chromium 启用 SVG 位移折射，非支持浏览器自动降级为 `css` |
| interactive | `boolean` | `true` | 是否开启指针动态高光追踪（`useLiquidLight`） |
| elevated | `boolean` | `false` | 是否使用高浮层玻璃背景浓度 |
| radius | `string \| number` | `'16px'` | 容器圆角 |
| refraction-scale | `number` | `18` | SVG 折射位移强度（`mode="refraction"`） |
| dispersion | `number` | `0.015` | RGB 色散强度（`mode="webgl"`） |
| tag | `string` | `'div'` | 自定义渲染标签 |

### WLiquidGlassFilter Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| id | `string` | `'w-liquid-glass-refraction'` | SVG `<filter>` ID |
| scale | `number` | `18` | `<feDisplacementMap>` 位移强度 |
| frequency | `number` | `0.014` | `<feTurbulence>` 基础频率 |
| blur | `number` | `0.6` | 置换噪声柔化半径 |

## Slots

| 名称 | 说明 |
|------|------|
| default | 液态玻璃表面内部承载内容 |
