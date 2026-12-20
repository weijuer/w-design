<template>
  <div class="portal-shell" :class="{ dark: isDark }">
    <WHeader class="portal-nav">
      <div class="portal-nav__inner">
        <div class="portal-logo">
          <span class="portal-logo__badge">W</span>
          <span class="portal-logo__text">W.Design Cloud</span>
        </div>
        <WMenu v-model:selectedKeys="navKeys" mode="horizontal" class="portal-menu">
          <WMenuItem value="hero" title="产品概览" />
          <WMenuItem value="features" title="核心能力" />
          <WMenuItem value="pricing" title="方案定价" />
          <WMenuItem value="contact" title="预约演示" />
        </WMenu>
        <div class="portal-nav__actions">
          <WStatus type="success" label="v2.0 在线" pulse size="small" />
          <WSwitch v-model="isDark" type="primary" />
          <WLink external href="https://vuejs.org">文档中心</WLink>
          <WButton type="primary" size="small" @click="trialVisible = true">免费试用</WButton>
        </div>
      </div>
    </WHeader>

    <main class="portal-main">
      <WBanner
        type="primary"
        icon="sparkles"
        title="W.Design Vue 2.0 正式发布"
        description="新增 WSparkline 迷你趋势图、WCommand 命令面板、WBanner 与 WStatus，支持亮暗双主题与 Shadow DOM。"
      />
      <!-- Hero Section -->
      <section id="hero" class="hero-section">
        <WChip type="primary" flat>全新 2.0 架构 · Vue 3 + Design Tokens</WChip>
        <h1 class="hero-title">构建现代企业级 Web 应用的统一设计系统</h1>
        <p class="hero-subtitle">
          内置 60+ 高品质组件、自研日历/时间/色板选择器、暗黑模式自适应与完整无障碍支持，开箱即用。
        </p>
        <div class="hero-actions">
          <WButton type="primary" size="large" @click="trialVisible = true">立即体验</WButton>
          <WSnippet code="pnpm add w-design-vue" @copy="() => message.success('安装命令已复制')" />
        </div>
        <div class="hero-carousel">
          <WCarousel :items="slides" autoplay :interval="4000" height="240px" />
        </div>
      </section>

      <!-- Features Section -->
      <section id="features" class="section-block">
        <div class="section-head">
          <h2>核心能力矩阵</h2>
          <WSegmented v-model="featureTab" :options="['设计系统', '工程体验', '企业级组件']" />
        </div>

        <div class="feature-grid">
          <WCard hoverable title="统一 Design Tokens">
            基于 CSS Custom Properties 与 color-mix 动态计算，支持品牌色实时切换与明暗主题无缝过渡。
            <div style="margin-top: 12px">
              <WSparkline :data="[28, 36, 42, 58, 66, 84, 96]" type="area" color="primary" :height="36" />
            </div>
          </WCard>
          <WCard hoverable title="全自研交互选择器">
            DatePicker（单日/区间/时间）、TimePicker、ColorPicker 与 Cascader 均内置 Shadow DOM 感知定位。
            <div style="margin-top: 12px">
              <WSparkline :data="[18, 29, 34, 48, 52, 68, 79]" type="line" color="success" :height="36" />
            </div>
          </WCard>
          <WCard hoverable title="指令式与声明式兼备">
            同时支持模板标签与 modal.confirm / message / notification / alert 函数式调用，开发效率倍增。
            <div style="margin-top: 12px">
              <WSparkline :data="[20, 32, 28, 44, 56, 64, 88]" type="bar" color="warning" :height="36" />
            </div>
          </WCard>
        </div>

        <WCard title="三步快速接入">
          <WSteps :active="1">
            <WStep title="安装组件包" description="pnpm add w-design-vue" />
            <WStep title="全局或按需引入" description="app.use(WDesignVue)" />
            <WStep title="定制主题令牌" description="覆盖 --color-primary 即可" />
          </WSteps>
        </WCard>
      </section>

      <!-- Pricing Section -->
      <section id="pricing" class="section-block">
        <div class="section-head">
          <h2>灵活的团队方案</h2>
          <WSpace :size="16" align="center" wrap>
            <WCountdown title="限时早鸟优惠倒计时" :value="promoTarget" format="DD 天 HH:mm:ss" />
            <WSegmented v-model="billing" :options="['按月付费', '按年付费（省20%）']" />
          </WSpace>
        </div>
        <div class="pricing-grid">
          <WCard title="开源社区版">
            <WStatistic title="永久免费" :value="0" prefix="¥" />
            <WDivider />
            <ul class="plan-list">
              <li>60+ 核心 Vue 3 组件</li>
              <li>暗黑模式与主题令牌</li>
              <li>MIT 开源协议</li>
            </ul>
            <WButton block @click="message.info('社区版可直接 pnpm add w-design-vue 使用')">立即安装</WButton>
          </WCard>
          <WCard title="企业专业版" shadowed>
            <WStatistic title="团队授权" :value="billing === '按月付费' ? 999 : 799" prefix="¥" suffix="/月" />
            <WDivider />
            <ul class="plan-list">
              <li>全套高阶数据组件与设计资产</li>
              <li>专属技术支持与定制主题服务</li>
              <li>私有化部署与安全合规审计</li>
            </ul>
            <WButton type="primary" block @click="trialVisible = true">预约企业方案</WButton>
          </WCard>
        </div>
      </section>

      <!-- Testimonials & Contact -->
      <section id="contact" class="section-block two-col">
        <WCard title="客户评价">
          <div class="testimonial-list">
            <div class="testimonial-item">
              <WUser name="陈宇 · 技术总监" description="某金融科技团队" :avatar-props="{ status: 'online' }" />
              <WRate :model-value="5" disabled />
              <p>「组件库样式统一且支持函数式 Modal/Alert，帮助我们两周内上线了新版风控后台。」</p>
            </div>
            <WDivider />
            <div class="testimonial-item">
              <WUser name="林薇 · 设计负责人" description="某 SaaS 平台" :avatar-props="{ status: 'online' }" />
              <WRate :model-value="5" disabled />
              <p>「自研 DatePicker 区间与暗黑主题契合度极高，设计还原度几乎 100%。」</p>
            </div>
          </div>
        </WCard>

        <WCard title="预约产品演示">
          <WForm :model="contactForm" layout="vertical">
            <WFormItem label="您的姓名" required>
              <WInput v-model="contactForm.name" placeholder="请输入姓名" />
            </WFormItem>
            <WFormItem label="企业邮箱" required>
              <WInput v-model="contactForm.email" placeholder="name@company.com" />
            </WFormItem>
            <WFormItem label="所在城市">
              <WCascader v-model="contactForm.region" :options="regionOptions" placeholder="请选择省 / 市" />
            </WFormItem>
            <WFormItem label="期望演示日期">
              <WDatePicker v-model="contactForm.date" show-time />
            </WFormItem>
            <WFormItem>
              <WButton type="primary" @click="submitContact">提交预约</WButton>
            </WFormItem>
          </WForm>
        </WCard>
      </section>

      <!-- FAQ Section -->
      <section class="section-block">
        <div class="section-head">
          <h2>常见问题（FAQ）</h2>
        </div>
        <WCollapse accordion>
          <WCollapseItem title="是否支持按需自动引入与 Tree-shaking？">
            支持。w-design-vue 提供 ES Module 产物及 w-design-vue/resolver，可与 unplugin-vue-components 无缝配合。
          </WCollapseItem>
          <WCollapseItem title="暗黑模式和品牌主色如何定制？">
            只需在根容器或 :root, :host 上覆盖 --color-primary、--w-bg-color、--w-text-color 等 CSS 变量即可实时生效。
          </WCollapseItem>
          <WCollapseItem title="是否兼容 VitePress / Nuxt 等 SSR 场景？">
            全部组件均已通过 Node SSR 渲染单测，浏览器专属对象均做了严格的环境守卫。
          </WCollapseItem>
        </WCollapse>
      </section>
    </main>

    <WFooter class="portal-footer">
      <span>© 2026 W.Design Vue · 企业官网与产品门户示例</span>
      <WLink href="#hero">返回顶部</WLink>
    </WFooter>

    <WModal v-model="trialVisible" title="申请免费试用" @ok="submitTrial" @cancel="trialVisible = false">
      <p>提交后我们将为您开通 14 天企业专业版全功能试用环境，并发送接入指南至您的邮箱。</p>
    </WModal>

    <WBackTop :visibility-height="180" />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { alert, message } from 'w-design-vue';

const isDark = ref(false);
const navKeys = ref(['hero']);
const featureTab = ref('设计系统');
const billing = ref('按年付费（省20%）');
const trialVisible = ref(false);
const promoTarget = ref(Date.now() + 1000 * 60 * 60 * 24 * 5 + 1000 * 1800);

const regionOptions = [
  {
    label: '上海市',
    value: 'sh',
    children: [
      { label: '浦东新区', value: 'pd' },
      { label: '徐汇区', value: 'xh' },
    ],
  },
  {
    label: '浙江省',
    value: 'zj',
    children: [
      { label: '杭州市', value: 'hz' },
      { label: '宁波市', value: 'nb' },
    ],
  },
];

const slides = [
  { title: 'W.Design Vue 企业级组件体系', description: '一致的视觉语言、暗黑模式与键盘无障碍体验' },
  { title: '高阶数据与表单能力', description: 'Table、Tree、Cascader、Transfer 与区间日期选择器' },
  { title: '极速接入与按需打包', description: '支持 ES Module、UMD 与 unplugin-vue-components 自动按需导入' },
];

const contactForm = reactive({
  name: '',
  email: '',
  region: [] as Array<string | number>,
  date: '',
});

const submitContact = () => {
  if (!contactForm.name || !contactForm.email) {
    message.warning('请填写姓名和企业邮箱');
    return;
  }
  alert.success({ title: '预约成功', description: `已为您预约 ${contactForm.date || '近期'} 产品演示` });
};

const submitTrial = () => {
  trialVisible.value = false;
  message.success('试用申请已提交！');
};
</script>

<style>
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
.portal-shell {
  min-height: 100vh;
  background: var(--w-bg-color, #ffffff);
  color: var(--w-text-color, #111827);
}
.portal-shell.dark {
  --w-bg-color: #0f172a;
  --w-fill-light: #1e293b;
  --w-text-color: #f8fafc;
  --w-text-secondary: #94a3b8;
  --w-border-color: #334155;
}
.portal-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid var(--w-border-color, #e5e7eb);
  background: var(--w-bg-color, #ffffff);
}
.portal-nav__inner {
  max-width: 1120px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 20px;
}
.portal-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
}
.portal-logo__badge {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--color-primary, #4827ec);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.portal-menu {
  flex: 1;
  max-width: 460px;
}
.portal-nav__actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.portal-main {
  max-width: 1120px;
  margin: 0 auto;
  padding: 40px 20px 64px;
  display: flex;
  flex-direction: column;
  gap: 56px;
}
.hero-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 18px;
}
.hero-title {
  margin: 0;
  font-size: clamp(28px, 4vw, 44px);
  line-height: 1.2;
}
.hero-subtitle {
  margin: 0;
  max-width: 640px;
  color: var(--w-text-secondary, #6b7280);
  font-size: 16px;
  line-height: 1.6;
}
.hero-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  justify-content: center;
}
.hero-carousel {
  width: 100%;
  margin-top: 12px;
}
.section-block {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.section-head h2 {
  margin: 0;
  font-size: 24px;
}
.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 18px;
}
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}
.plan-list {
  margin: 0 0 18px;
  padding-left: 18px;
  line-height: 1.9;
  color: var(--w-text-secondary, #6b7280);
}
.two-col {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 20px;
}
.testimonial-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.testimonial-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.testimonial-item p {
  margin: 0;
  font-size: 14px;
  color: var(--w-text-secondary, #6b7280);
}
.portal-footer {
  border-top: 1px solid var(--w-border-color, #e5e7eb);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  font-size: 13px;
  color: var(--w-text-secondary, #6b7280);
}
</style>
