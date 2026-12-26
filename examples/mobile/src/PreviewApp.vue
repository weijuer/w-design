<template>
  <WmConfigProvider
    :theme="dark ? 'dark' : 'light'"
    :theme-overrides="{ primaryColor }"
    class="sim-provider"
  >
    <div class="sim-screen">
      <WmNavBar :title="pageTitle" left-arrow :fixed="false" />

      <div class="sim-body">
        <!-- Button -->
        <template v-if="section === 'button'">
          <div class="sim-block">
            <div class="sim-label">按钮类型与 Liquid Glass</div>
            <div class="sim-row">
              <WmButton type="primary" size="small">主要</WmButton>
              <WmButton type="success" size="small">成功</WmButton>
              <WmButton type="warning" size="small">警告</WmButton>
              <WmButton type="danger" size="small">危险</WmButton>
            </div>
            <div class="sim-row">
              <WmButton type="primary" plain hairline size="small">细边框</WmButton>
              <WmButton type="primary" round size="small">圆角</WmButton>
              <WmButton type="primary" icon="cart" size="small">图标</WmButton>
            </div>
            <div class="sim-glass-stage">
              <WmButton glass round size="small">Liquid Glass</WmButton>
              <WmButton glass icon="heart" size="small">收藏</WmButton>
            </div>
            <WmButton type="primary" block round @click="showSuccessToast('点击主按钮')">
              通栏主按钮
            </WmButton>
          </div>
        </template>

        <!-- Cell -->
        <template v-else-if="section === 'cell'">
          <WmCellGroup inset title="卡片式分组">
            <WmCell title="单元格" value="内容" />
            <WmCell title="带图标箭头" icon="user" value="设置" is-link />
            <WmCell title="描述信息" label="辅助说明文字" value="详情" is-link />
          </WmCellGroup>
        </template>

        <!-- Tag & Badge -->
        <template v-else-if="section === 'tag'">
          <div class="sim-block">
            <div class="sim-label">标签样式</div>
            <div class="sim-row">
              <WmTag type="primary">主要</WmTag>
              <WmTag type="success">成功</WmTag>
              <WmTag type="warning" round>圆角</WmTag>
              <WmTag type="danger" plain>空心</WmTag>
            </div>
            <div class="sim-label">徽标提示</div>
            <div class="sim-row">
              <WmBadge :content="5"><WmButton size="small">消息</WmButton></WmBadge>
              <WmBadge :content="120" :max="99"><WmButton size="small">通知</WmButton></WmBadge>
              <WmBadge dot><WmButton size="small">红点</WmButton></WmBadge>
            </div>
          </div>
        </template>

        <!-- Field / Search / Form -->
        <template
          v-else-if="section === 'field' || section === 'search' || section === 'form-controls'"
        >
          <WmSearch v-model="keyword" placeholder="搜索内容..." show-action />
          <WmCellGroup inset title="表单录入">
            <WmField v-model="username" label="用户名" placeholder="请输入" clearable required />
            <WmCell title="开关" center>
              <template #value><WmSwitch v-model="checked" /></template>
            </WmCell>
            <WmCell title="步进器" center>
              <template #value><WmStepper v-model="stepVal" /></template>
            </WmCell>
            <WmCell title="评分" center>
              <template #value><WmRate v-model="rateVal" /></template>
            </WmCell>
          </WmCellGroup>
        </template>

        <!-- Picker -->
        <template v-else-if="section === 'picker'">
          <WmPicker
            v-model="city"
            title="选择城市"
            :columns="[
              { text: '上海', value: 'sh' },
              { text: '北京', value: 'bj' },
              { text: '杭州', value: 'hz' }
            ]"
          />
        </template>

        <!-- Popup / Toast / ActionSheet -->
        <template
          v-else-if="section === 'popup' || section === 'toast' || section === 'action-sheet'"
        >
          <div class="sim-block">
            <div class="sim-label">所有弹层与提示均隔离在手机视口内</div>
            <WmButton type="primary" block round @click="showSuccessToast('操作成功')">
              成功 Toast
            </WmButton>
            <WmButton block round @click="onOpenDialog">确认弹窗 Dialog</WmButton>
            <WmButton block round @click="showPopup = true">底部 Liquid Glass Popup</WmButton>
            <WmButton type="warning" block round @click="showAction = true">
              打开 ActionSheet
            </WmButton>
          </div>
          <WmPopup v-model:show="showPopup" position="bottom" round closeable>
            <div style="padding: 28px 20px">
              <strong>Liquid Glass 弹出层</strong>
              <p style="font-size: 13px; opacity: 0.75">
                支持暗黑模式、安全区适配与返回键关闭，且严格限定在手机预览框内。
              </p>
            </div>
          </WmPopup>
          <WmActionSheet
            v-model:show="showAction"
            description="快捷操作"
            :actions="[
              { name: '分享好友' },
              { name: '复制链接' },
              { name: '删除', color: '#ff4d4f' }
            ]"
          />
        </template>

        <!-- PullRefresh / Swipe -->
        <template v-else-if="section === 'pull-refresh' || section === 'swipe'">
          <div style="padding: 12px">
            <WmSwipe :autoplay="3000" style="border-radius: 12px; margin-bottom: 12px">
              <WmSwipeItem v-for="(bg, i) in ['#4827ec', '#2563eb', '#059669']" :key="i">
                <div
                  :style="{
                    height: '120px',
                    background: bg,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 600
                  }"
                >
                  Banner {{ i + 1 }}
                </div>
              </WmSwipeItem>
            </WmSwipe>
          </div>
          <WmSwipeCell :right-width="76">
            <WmCell title="左滑露出操作" value="向左滑" />
            <template #right>
              <WmButton
                type="danger"
                square
                style="width: 76px; height: 100%"
                @click="showToast('已删除')"
              >
                删除
              </WmButton>
            </template>
          </WmSwipeCell>
        </template>

        <!-- Commerce / Extra -->
        <template v-else-if="section === 'commerce'">
          <WmWatermark content="W Design Mobile">
            <WmCellGroup inset title="电商与高级组件">
              <WmCell title="文本高亮">
                <template #value>
                  <WmHighlight keywords="Glass" source-string="Liquid Glass" />
                </template>
              </WmCell>
              <WmCell title="密码输入">
                <template #value>
                  <span style="font-size: 12px; opacity: 0.7">已输入 {{ pwd.length }}/6</span>
                </template>
              </WmCell>
            </WmCellGroup>
            <div style="margin-top: 12px">
              <WmPasswordInput :value="pwd" focused @focus="showKeyboard = true" />
            </div>
            <div style="padding: 16px; display: flex; flex-direction: column; gap: 8px">
              <WmButton size="small" block @click="showKeyboard = !showKeyboard">
                {{ showKeyboard ? '收起数字键盘' : '打开数字键盘' }}
              </WmButton>
              <WmButton type="primary" size="small" block @click="showShare = true">
                打开分享面板
              </WmButton>
            </div>
          </WmWatermark>
          <WmNumberKeyboard
            v-model:show="showKeyboard"
            extra-key="."
            @input="onKeyInput"
            @delete="onKeyDelete"
          />
          <WmShareSheet
            v-model:show="showShare"
            :options="[
              { name: '微信', icon: 'message' },
              { name: '复制链接', icon: 'link' },
              { name: '分享海报', icon: 'image' }
            ]"
            @select="onSelectShare"
          />
          <WmSubmitBar
            :price="3050"
            :safe-area-inset-bottom="false"
            style="position: static; margin-top: 8px"
            @submit="showSuccessToast('提交成功')"
          />
        </template>

        <!-- Vant Plus -->
        <template v-else-if="section === 'vant-plus'">
          <WmDropdownMenu>
            <WmDropdownItem
              v-model="dropdownVal"
              :options="[
                { text: '全部商品', value: 'all' },
                { text: '新款上架', value: 'new' }
              ]"
            />
            <WmDropdownItem
              v-model="sortVal"
              :options="[
                { text: '默认排序', value: 'default' },
                { text: '销量优先', value: 'sales' }
              ]"
            />
          </WmDropdownMenu>
          <div class="sim-block">
            <WmSteps :active="stepIdx">
              <WmStep>下单</WmStep>
              <WmStep>发货</WmStep>
              <WmStep>完成</WmStep>
            </WmSteps>
            <div class="sim-row" style="align-items: center">
              <WmCircle :current-rate="circleRate" :size="68" />
              <WmButton size="small" @click="stepIdx = (stepIdx + 1) % 3">切换步骤</WmButton>
              <WmButton
                type="primary"
                size="small"
                @click="showNotify({ type: 'success', message: '操作成功' })"
              >
                Notify
              </WmButton>
            </div>
            <WmCard
              title="W Design Pro 耳机"
              desc="空间音频 · 液态玻璃质感"
              price="1299.00"
              origin-price="1599.00"
              num="1"
              tag="热卖"
            />
          </div>
        </template>

        <!-- Default / Overview / Nav / Tabs / Progress -->
        <template v-else>
          <WmNoticeBar
            text="W Design Mobile：支持 iframe 隔离真机预览与动态皮肤联动！"
            mode="closeable"
          />
          <WmSearch v-model="keyword" placeholder="搜索移动端组件" />
          <WmTabs v-model="tab">
            <WmTab :name="0" title="概览">
              <WmCellGroup inset>
                <WmCell title="主题皮肤" value="随顶部换肤实时联动" />
                <WmCell title="当前进度" center>
                  <template #value><WmProgress :percentage="72" style="width: 110px" /></template>
                </WmCell>
                <WmCell title="活动倒计时" center>
                  <template #value><WmCountDown :time="3600 * 1000" /></template>
                </WmCell>
              </WmCellGroup>
            </WmTab>
            <WmTab :name="1" title="折叠">
              <WmCollapse v-model="collapseVal" accordion>
                <WmCollapseItem name="1" title="Liquid Glass">
                  支持 135° 镜面高光与暗黑模式
                </WmCollapseItem>
                <WmCollapseItem name="2" title="iframe 隔离预览">
                  弹窗、Toast 等严格限制在手机视口内
                </WmCollapseItem>
              </WmCollapse>
            </WmTab>
          </WmTabs>
        </template>
      </div>

      <WmTabbar v-model="tabbarIdx" :fixed="false">
        <WmTabbarItem :name="0" icon="home">首页</WmTabbarItem>
        <WmTabbarItem :name="1" icon="appstore" badge="4">组件</WmTabbarItem>
        <WmTabbarItem :name="2" icon="user" dot>我的</WmTabbarItem>
      </WmTabbar>
    </div>
  </WmConfigProvider>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  WmActionSheet,
  WmBadge,
  WmButton,
  WmCard,
  WmCell,
  WmCellGroup,
  WmCircle,
  WmCollapse,
  WmCollapseItem,
  WmConfigProvider,
  WmCountDown,
  WmDropdownItem,
  WmDropdownMenu,
  WmField,
  WmHighlight,
  WmNavBar,
  WmNoticeBar,
  WmNumberKeyboard,
  WmPasswordInput,
  WmPicker,
  WmPopup,
  WmProgress,
  WmRate,
  WmSearch,
  WmShareSheet,
  WmStep,
  WmSteps,
  WmStepper,
  WmSubmitBar,
  WmSwipe,
  WmSwipeCell,
  WmSwipeItem,
  WmSwitch,
  WmTab,
  WmTabbar,
  WmTabbarItem,
  WmTabs,
  WmTag,
  WmWatermark,
  showConfirmDialog,
  showNotify,
  showSuccessToast,
  showToast
} from 'w-design-mobile'

const section = ref('index')
const dark = ref(false)
const primaryColor = ref('#4827ec')

const keyword = ref('')
const username = ref('Alice')
const checked = ref(true)
const stepVal = ref(2)
const rateVal = ref(4)
const city = ref(['sh'])
const showPopup = ref(false)
const showAction = ref(false)
const showShare = ref(false)
const tab = ref(0)
const collapseVal = ref('1')
const tabbarIdx = ref(0)
const pwd = ref('12')
const showKeyboard = ref(false)
const dropdownVal = ref('all')
const sortVal = ref('default')
const stepIdx = ref(1)
const circleRate = ref(72)

const pageTitle = computed(() => {
  const titles: Record<string, string> = {
    index: 'W Design Mobile',
    button: 'Button 按钮',
    cell: 'Cell 单元格',
    tag: 'Tag & Badge',
    field: 'Field 输入框',
    search: 'Search 搜索',
    'form-controls': '表单控件',
    picker: 'Picker 选择器',
    popup: 'Popup 弹出层',
    toast: 'Toast & Dialog',
    'action-sheet': 'ActionSheet',
    'pull-refresh': 'PullRefresh',
    swipe: 'Swipe 轮播',
    'nav-bar': 'NavBar & Tabbar',
    tabs: 'Tabs & Collapse',
    progress: 'Progress 进度',
    commerce: '电商与高级组件',
    'vant-plus': 'Vant 对标扩展组件'
  }
  return titles[section.value] || 'W Design Mobile'
})

const applySync = (payload: { section?: string; dark?: boolean; primaryColor?: string }) => {
  if (typeof payload.section === 'string') {
    section.value = payload.section
  }
  if (typeof payload.dark === 'boolean') {
    dark.value = payload.dark
  }
  if (typeof payload.primaryColor === 'string' && payload.primaryColor) {
    primaryColor.value = payload.primaryColor
  }
}

const onMessage = (event: MessageEvent) => {
  if (event.data && event.data.type === 'w-mobile-sim-sync') {
    applySync(event.data)
  }
}

const onKeyInput = (k: string) => {
  if (pwd.value.length < 6) pwd.value += k
}

const onKeyDelete = () => {
  pwd.value = pwd.value.slice(0, -1)
}

const onOpenDialog = () => {
  showConfirmDialog({
    title: '操作确认',
    message: '该确认弹窗完全隔离在手机模拟器的 iframe 内。'
  })
    .then(() => showSuccessToast('已确认'))
    .catch(() => showToast('已取消'))
}

const onSelectShare = (opt: { name: string }) => {
  showToast(opt.name)
  showShare.value = false
}

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  applySync({
    section: params.get('section') || undefined,
    dark: params.get('dark') === '1',
    primaryColor: params.get('primary') || undefined
  })
  window.addEventListener('message', onMessage)
})

onBeforeUnmount(() => {
  window.removeEventListener('message', onMessage)
})
</script>

<style scoped>
.sim-provider {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.sim-screen {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--w-fill-light, #f7f8fa);
}

.sim-body {
  flex: 1;
  overflow-y: auto;
  padding-bottom: 16px;
}

.sim-block {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sim-label {
  font-size: 12px;
  color: var(--w-text-secondary, #646566);
}

.sim-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.sim-glass-stage {
  padding: 12px;
  border-radius: 12px;
  background: linear-gradient(135deg, #4827ec, #06b6d4);
  display: flex;
  gap: 8px;
}
</style>
