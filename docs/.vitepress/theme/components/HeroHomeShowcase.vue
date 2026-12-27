<template>
  <div class="w-heroui-home">
    <!-- Hero Section -->
    <section class="w-heroui-hero">
      <div class="w-heroui-hero__left">
        <a class="w-heroui-pill" :href="withBase('/components/')">
          <span class="w-heroui-pill__dot" />
          <span>W Design 5.0 · Liquid Glass + 万级虚拟滚动</span>
        </a>

        <h1 class="w-heroui-title">
          构建兼具
          <span class="w-heroui-title__grad">液态玻璃质感</span>
          与
          <span class="w-heroui-title__grad">极致性能</span>
          的企业级 UI
        </h1>

        <p class="w-heroui-subtitle">
          面向中后台、品牌官网与移动端 H5 的 Vue 3 + TypeScript 设计系统。内置三层 Design Tokens、5
          套动态皮肤、65+ PC 组件与 60+ Vant 对标移动端组件。
        </p>

        <div class="w-heroui-actions">
          <a class="w-heroui-btn w-heroui-btn--primary" :href="withBase('/components/')">
            浏览 PC 组件库 →
          </a>
          <a class="w-heroui-btn w-heroui-btn--glass" :href="withBase('/mobile/')">移动端组件库</a>
          <button type="button" class="w-heroui-install" @click="copyInstall">
            <WCode color="default" size="md">
              {{ copied ? '✓ 已复制 pnpm add w-design-vue' : '$ pnpm add w-design-vue' }}
            </WCode>
          </button>
        </div>
      </div>

      <!-- HeroUI-style Floating Liquid Glass Collage -->
      <div class="w-heroui-hero__right">
        <div class="w-heroui-mesh" aria-hidden="true" />

        <div class="w-heroui-collage">
          <div class="w-heroui-glass-card w-heroui-glass-card--main">
            <div class="w-heroui-card-row">
              <div style="display: flex; align-items: center; gap: 10px">
                <WBadge :value="3">
                  <WAvatar name="WD" />
                </WBadge>
                <div>
                  <div style="font-weight: 700; font-size: 14px">W Design Pro</div>
                  <div style="font-size: 12px; opacity: 0.7">Liquid Glass System</div>
                </div>
              </div>
              <WChip theme="primary">v5.0.0</WChip>
            </div>

            <WSegmented
              v-model="heroTab"
              block
              :options="[
                { label: 'Glass', value: 'glass' },
                { label: 'Virtual', value: 'virtual' },
                { label: 'Tokens', value: 'tokens' }
              ]"
            />

            <div class="w-heroui-card-row">
              <WCircularProgress
                :value="heroTab === 'glass' ? 84 : heroTab === 'virtual' ? 96 : 72"
                color="primary"
                size="md"
              />
              <div style="flex: 1; display: flex; flex-direction: column; gap: 8px">
                <div style="display: flex; justify-content: space-between; font-size: 12px">
                  <span>渲染帧率</span>
                  <strong>60 FPS</strong>
                </div>
                <WProgress :percentage="heroTab === 'virtual' ? 96 : 82" />
              </div>
            </div>

            <div class="w-heroui-card-row">
              <WSwitch v-model="glassEnabled" />
              <WButton glass size="small" @click="WMessage.success('Liquid Glass 交互就绪')">
                液态按钮
              </WButton>
              <WButton type="primary" size="small" @click="WMessage.info('支持函数式调用')">
                立即体验
              </WButton>
            </div>
          </div>

          <div class="w-heroui-glass-card w-heroui-glass-card--float">
            <WStatistic title="组件与模块" :value="125" suffix="+" />
            <WSparkline :data="[28, 42, 36, 64, 58, 84, 98]" />
            <WStatus type="success" label="SSR & A11y 就绪" pulse />
          </div>
        </div>
      </div>
    </section>

    <!-- 4-Card Bento Capabilities -->
    <section class="w-heroui-section">
      <div class="w-heroui-bento-grid">
        <div class="w-heroui-bento-item">
          <span class="w-heroui-badge">Liquid Glass</span>
          <h3>多层光学折射质感</h3>
          <p>
            镜面高光（Specular）+ 135° Fresnel 描边 + 高饱和背景模糊，自动适配暗黑与降透明度模式。
          </p>
        </div>
        <div class="w-heroui-bento-item">
          <span class="w-heroui-badge">Design Tokens</span>
          <h3>三层动态主题系统</h3>
          <p>
            基于
            <code>color-mix(in oklab, ...)</code>
            派生交互色，支持 5 套预设皮肤、Shadow DOM 与高对比度。
          </p>
        </div>
        <div class="w-heroui-bento-item">
          <span class="w-heroui-badge">10,000+ Rows</span>
          <h3>虚拟滚动与 O(1) 反选</h3>
          <p>
            <code>WTable</code>
            、
            <code>WTree</code>
            与
            <code>WVirtualList</code>
            支持万级数据秒级加载、流畅滚动与批量反选。
          </p>
        </div>
        <div class="w-heroui-bento-item">
          <span class="w-heroui-badge">Mobile + PC</span>
          <h3>双端同源架构</h3>
          <p>
            <code>w-design-vue</code>
            与对标 Vant 4 的
            <code>w-design-mobile</code>
            共享底层令牌，支持右侧 iframe 真机预览。
          </p>
        </div>
      </div>
    </section>

    <!-- Interactive Playground Section -->
    <section class="w-heroui-section">
      <div class="w-heroui-section-head">
        <h2>设计规范与实时交互沙箱</h2>
        <p>统一字号阶梯、边框与交互态令牌，所见即所得。</p>
      </div>

      <div class="w-heroui-playground">
        <div class="w-heroui-playground__controls">
          <WSegmented
            v-model="playMode"
            :options="[
              { label: '万级虚拟列表', value: 'virtual' },
              { label: '可拖拽分栏 Splitter', value: 'splitter' },
              { label: '环形进度 & Code', value: 'heroui' }
            ]"
          />
          <div style="display: flex; gap: 8px; flex-wrap: wrap">
            <WCode color="primary">WVirtualList</WCode>
            <WCode color="success">WSplitter</WCode>
            <WCode color="warning">WCircularProgress</WCode>
          </div>
        </div>

        <div class="w-heroui-playground__stage">
          <WVirtualList
            v-if="playMode === 'virtual'"
            :items="bigRows"
            :height="220"
            :item-height="40"
            item-key="id"
          >
            <template #default="{ item, index }">
              <div style="display: flex; justify-content: space-between; width: 100%">
                <span>{{ item.title }}</span>
                <span style="opacity: 0.65; font-size: 12px">第 {{ index + 1 }} / 10,000 行</span>
              </div>
            </template>
          </WVirtualList>

          <div v-else-if="playMode === 'splitter'" style="height: 220px">
            <WSplitter v-model="splitRatio" :min="20" :max="80">
              <template #first>
                <div style="padding: 16px">
                  左侧面板（{{ splitRatio }}%）— 支持鼠标拖拽与键盘方向键
                </div>
              </template>
              <template #second>
                <div style="padding: 16px">
                  右侧主工作区（{{ (100 - splitRatio).toFixed(1) }}%）
                </div>
              </template>
            </WSplitter>
          </div>

          <div
            v-else
            style="display: flex; flex-wrap: wrap; align-items: center; gap: 24px; padding: 12px"
          >
            <WCircularProgress :value="76" color="primary" size="lg" label="构建覆盖率" />
            <WCircularProgress :value="92" color="success" size="lg" label="测试通过率" />
            <WCircularProgress indeterminate size="lg" label="实时热更新" />
            <div style="display: flex; flex-direction: column; gap: 8px">
              <WCode size="md">import { WTable, WTree, WVirtualList } from 'w-design-vue'</WCode>
              <WCode color="primary" size="md">app.use(WDesignVue, { prefix: 'W' })</WCode>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { withBase } from 'vitepress'
import {
  WAvatar,
  WBadge,
  WButton,
  WChip,
  WCircularProgress,
  WCode,
  WMessage,
  WProgress,
  WSegmented,
  WSparkline,
  WSplitter,
  WStatistic,
  WStatus,
  WSwitch,
  WVirtualList
} from 'w-design-vue'

const heroTab = ref('glass')
const glassEnabled = ref(true)
const playMode = ref('virtual')
const splitRatio = ref(38)
const copied = ref(false)

const bigRows = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  title: `高性能虚拟滚动条目 #${String(i + 1).padStart(5, '0')}`
}))

const copyInstall = async () => {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    await navigator.clipboard.writeText('pnpm add w-design-vue')
  }
  copied.value = true
  WMessage.success('已复制安装命令')
  setTimeout(() => {
    copied.value = false
  }, 1800)
}
</script>

<style scoped>
.w-heroui-home {
  position: relative;
  padding: 40px 24px 80px;
  max-width: 1240px;
  margin: 0 auto;
}

.w-heroui-hero {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 48px;
  align-items: center;
  padding: 32px 0 56px;
}

@media (max-width: 960px) {
  .w-heroui-hero {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 16px 0 40px;
  }
}

.w-heroui-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 14px;
  border-radius: 9999px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border: 1px solid color-mix(in oklab, var(--vp-c-brand-1) 25%, transparent);
  text-decoration: none;
  margin-bottom: 20px;
}

.w-heroui-pill__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--vp-c-brand-1);
}

.w-heroui-title {
  margin: 0 0 18px;
  font-size: clamp(2rem, 4vw, 3.25rem);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--vp-c-text-1);
}

.w-heroui-title__grad {
  background: linear-gradient(135deg, var(--vp-c-brand-1) 0%, #8b5cf6 52%, #06b6d4 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.w-heroui-subtitle {
  margin: 0 0 28px;
  font-size: 16px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  max-width: 560px;
}

.w-heroui-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.w-heroui-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  padding: 0 22px;
  border-radius: 9999px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.2s ease;
}

.w-heroui-btn:hover {
  transform: translateY(-2px);
}

.w-heroui-btn--primary {
  background: var(--vp-c-brand-1);
  color: #ffffff;
  box-shadow: 0 12px 28px -8px color-mix(in oklab, var(--vp-c-brand-1) 60%, transparent);
}

.w-heroui-btn--glass {
  color: var(--vp-c-text-1);
  background: var(--w-glass-bg, rgba(255, 255, 255, 0.66));
  border: 1px solid var(--w-border-color, #e2e8f0);
  backdrop-filter: blur(18px) saturate(180%);
}

.w-heroui-install {
  border: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
}

.w-heroui-hero__right {
  position: relative;
  padding: 20px;
}

.w-heroui-mesh {
  position: absolute;
  inset: -16px;
  border-radius: 32px;
  background:
    radial-gradient(
      60% 60% at 25% 25%,
      color-mix(in oklab, var(--vp-c-brand-1) 34%, transparent),
      transparent 70%
    ),
    radial-gradient(55% 55% at 80% 70%, rgba(6, 182, 212, 0.28), transparent 70%);
  filter: blur(28px);
  z-index: 0;
}

.w-heroui-collage {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.w-heroui-glass-card {
  padding: 20px;
  border-radius: 22px;
  border: 1px solid var(--w-glass-border, rgba(255, 255, 255, 0.65));
  background:
    var(
      --w-glass-specular,
      radial-gradient(130% 90% at 12% 0%, rgba(255, 255, 255, 0.55) 0%, transparent 58%)
    ),
    var(--w-glass-bg-elevated, rgba(255, 255, 255, 0.8));
  backdrop-filter: var(--w-glass-blur, blur(24px) saturate(200%));
  -webkit-backdrop-filter: var(--w-glass-blur, blur(24px) saturate(200%));
  box-shadow: var(--w-glass-shadow, 0 18px 42px -10px rgba(15, 23, 42, 0.16));
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.w-heroui-glass-card--float {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
}

.w-heroui-card-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.w-heroui-section {
  margin-top: 32px;
}

.w-heroui-section-head {
  margin-bottom: 20px;
}

.w-heroui-section-head h2 {
  margin: 0 0 6px;
  font-size: 26px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.w-heroui-section-head p {
  margin: 0;
  color: var(--vp-c-text-2);
}

.w-heroui-bento-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 18px;
}

.w-heroui-bento-item {
  padding: 22px;
  border-radius: 20px;
  border: 1px solid var(--w-border-color, #e2e8f0);
  background: color-mix(in oklab, var(--vp-c-bg-soft) 72%, transparent);
  backdrop-filter: blur(14px);
  transition:
    transform 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease;
}

.w-heroui-bento-item:hover {
  transform: translateY(-3px);
  border-color: color-mix(in oklab, var(--vp-c-brand-1) 45%, transparent);
  box-shadow: 0 18px 38px -14px color-mix(in oklab, var(--vp-c-brand-1) 20%, transparent);
}

.w-heroui-badge {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  padding: 3px 10px;
  border-radius: 9999px;
  margin-bottom: 12px;
}

.w-heroui-bento-item h3 {
  margin: 0 0 8px;
  font-size: 17px;
  font-weight: 700;
}

.w-heroui-bento-item p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.w-heroui-playground {
  padding: 22px;
  border-radius: 22px;
  border: 1px solid var(--w-border-color, #e2e8f0);
  background: color-mix(in oklab, var(--vp-c-bg-soft) 65%, transparent);
  backdrop-filter: blur(16px);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.w-heroui-playground__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
</style>
