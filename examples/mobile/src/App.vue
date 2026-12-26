<template>
  <div class="mobile-stage">
    <WmConfigProvider :theme="isDark ? 'dark' : 'light'" :theme-overrides="{ primaryColor }">
      <div class="mobile-phone">
        <WmNavBar
          title="W Design Mobile"
          left-text="菜单"
          right-text="主题"
          :fixed="false"
          @click-right="showThemeSheet = true"
        />

        <main class="mobile-phone__body">
          <template v-if="activeTab === 0">
            <WmNoticeBar
              text="W Design Mobile 企业级移动端组件库，支持安全区、触控手势与 Liquid Glass。"
              mode="closeable"
            />
            <WmSearch
              v-model="keyword"
              placeholder="搜索移动端组件..."
              show-action
              @search="onSearch"
            />

            <div style="padding: 8px 12px 12px">
              <WmSwipe :autoplay="3500" style="border-radius: 12px">
                <WmSwipeItem v-for="(banner, i) in banners" :key="i">
                  <div class="banner-card" :style="{ background: banner.bg }">
                    <strong>{{ banner.title }}</strong>
                    <span>{{ banner.desc }}</span>
                  </div>
                </WmSwipeItem>
              </WmSwipe>
            </div>

            <WmGrid :column-num="4" :border="false">
              <WmGridItem icon="appstore" text="基础组件" @click="activeTab = 1" />
              <WmGridItem icon="edit" text="表单录入" @click="activeTab = 1" />
              <WmGridItem icon="bell" text="反馈浮层" badge="New" @click="showAction = true" />
              <WmGridItem icon="setting" text="主题定制" @click="showThemeSheet = true" />
            </WmGrid>

            <WmPullRefresh v-model="refreshing" @refresh="onRefresh">
              <WmCellGroup inset title="企业级特性" style="margin-top: 8px">
                <WmCell title="暗黑模式" center>
                  <template #value><WmSwitch v-model="isDark" /></template>
                </WmCell>
                <WmCell title="所在城市" :value="cityLabel" is-link @click="showPicker = true" />
                <WmCell title="任务进度" center>
                  <template #value>
                    <WmProgress :percentage="progress" style="width: 120px" />
                  </template>
                </WmCell>
                <WmCell title="活动倒计时" center>
                  <template #value><WmCountDown :time="7200 * 1000" /></template>
                </WmCell>
              </WmCellGroup>
            </WmPullRefresh>
          </template>

          <template v-else-if="activeTab === 1">
            <WmTabs v-model="subTab">
              <WmTab :name="0" title="表单录入">
                <WmCellGroup inset>
                  <WmField
                    v-model="form.name"
                    label="联系人"
                    placeholder="请输入姓名"
                    clearable
                    required
                  />
                  <WmField
                    v-model="form.phone"
                    label="手机号"
                    type="tel"
                    placeholder="请输入手机号"
                  />
                  <WmCell title="购买数量" center>
                    <template #value><WmStepper v-model="form.qty" :min="1" :max="20" /></template>
                  </WmCell>
                  <WmCell title="服务评分" center>
                    <template #value><WmRate v-model="form.rate" /></template>
                  </WmCell>
                </WmCellGroup>
                <div style="padding: 16px">
                  <WmButton type="primary" round block @click="onSubmitForm">提交表单</WmButton>
                </div>
              </WmTab>
              <WmTab :name="1" title="手势与列表">
                <WmSwipeCell :right-width="76">
                  <WmCell title="左滑操作单元格" label="向左滑动可露出删除按钮" value="试试看" />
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
                <WmList v-model:loading="listLoading" :finished="listFinished" @load="onLoadMore">
                  <WmCell v-for="n in listItems" :key="n" :title="`动态列表项 #${n}`" is-link />
                </WmList>
              </WmTab>
            </WmTabs>
          </template>

          <template v-else>
            <div style="padding: 20px 16px; display: flex; flex-direction: column; gap: 12px">
              <WmButton type="primary" round block @click="showSuccessToast('操作成功')">
                成功 Toast
              </WmButton>
              <WmButton type="default" round block @click="showAction = true">
                打开 ActionSheet
              </WmButton>
              <WmButton type="warning" round block @click="onConfirmDialog">确认 Dialog</WmButton>
            </div>
          </template>
        </main>

        <WmTabbar v-model="activeTab" :fixed="false">
          <WmTabbarItem :name="0" icon="home">首页</WmTabbarItem>
          <WmTabbarItem :name="1" icon="appstore" badge="12">组件</WmTabbarItem>
          <WmTabbarItem :name="2" icon="user" dot>交互</WmTabbarItem>
        </WmTabbar>
      </div>

      <WmPopup v-model:show="showPicker" position="bottom" round>
        <WmPicker
          v-model="selectedCity"
          title="选择城市"
          :columns="cities"
          @confirm="showPicker = false"
          @cancel="showPicker = false"
        />
      </WmPopup>

      <WmActionSheet
        v-model:show="showAction"
        description="移动端快捷操作"
        :actions="[
          { name: '分享到微信' },
          { name: '生成海报' },
          { name: '取消关注', color: '#ff4d4f' }
        ]"
        @select="onSelectAction"
      />

      <WmActionSheet
        v-model:show="showThemeSheet"
        description="切换品牌主题色"
        :actions="themeActions"
        @select="onSelectTheme"
      />
    </WmConfigProvider>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import {
  WmActionSheet,
  WmButton,
  WmCell,
  WmCellGroup,
  WmConfigProvider,
  WmCountDown,
  WmField,
  WmGrid,
  WmGridItem,
  WmList,
  WmNavBar,
  WmNoticeBar,
  WmPicker,
  WmPopup,
  WmProgress,
  WmPullRefresh,
  WmRate,
  WmSearch,
  WmStepper,
  WmSwipe,
  WmSwipeCell,
  WmSwipeItem,
  WmSwitch,
  WmTab,
  WmTabbar,
  WmTabbarItem,
  WmTabs,
  showConfirmDialog,
  showSuccessToast,
  showToast
} from 'w-design-mobile'

const isDark = ref(false)
const primaryColor = ref('#4827ec')
const activeTab = ref(0)
const subTab = ref(0)
const keyword = ref('')
const refreshing = ref(false)
const progress = ref(72)
const showPicker = ref(false)
const showAction = ref(false)
const showThemeSheet = ref(false)
const selectedCity = ref(['sh'])

const form = reactive({
  name: 'Alice',
  phone: '13800138000',
  qty: 2,
  rate: 5
})

const cities = [
  { text: '上海', value: 'sh' },
  { text: '北京', value: 'bj' },
  { text: '杭州', value: 'hz' },
  { text: '深圳', value: 'sz' }
]
const cityLabel = computed(
  () => cities.find(c => c.value === selectedCity.value[0])?.text ?? '上海'
)

const banners = [
  {
    title: 'W Design Mobile 1.0',
    desc: '企业级 Vue 3 移动端组件库',
    bg: 'linear-gradient(135deg, #4827ec, #7c3aed)'
  },
  {
    title: 'Liquid Glass 设计语言',
    desc: '安全区适配 + 暗黑模式 + 主题定制',
    bg: 'linear-gradient(135deg, #0ea5e9, #2563eb)'
  }
]

const themeActions = [
  { name: '品牌紫 (#4827ec)', value: '#4827ec' },
  { name: '极客蓝 (#1677ff)', value: '#1677ff' },
  { name: '微信绿 (#07c160)', value: '#07c160' }
]

const listItems = ref([1, 2, 3, 4])
const listLoading = ref(false)
const listFinished = ref(false)

const onSearch = (v: string) => showToast(`搜索：${v}`)
const onRefresh = () => {
  setTimeout(() => {
    refreshing.value = false
    showSuccessToast('已刷新')
  }, 500)
}
const onSubmitForm = () => showSuccessToast(`已提交：${form.name}`)
const onLoadMore = () => {
  setTimeout(() => {
    const start = listItems.value.length + 1
    for (let i = 0; i < 3; i++) listItems.value.push(start + i)
    listLoading.value = false
    if (listItems.value.length >= 10) listFinished.value = true
  }, 400)
}
const onSelectAction = (item: { name: string }) => {
  showToast(`点击了：${item.name}`)
}
const onSelectTheme = (item: { name: string; value?: string }) => {
  if (item.value) primaryColor.value = item.value
}
const onConfirmDialog = () => {
  showConfirmDialog({ title: '确认提示', message: '是否确认执行当前移动端操作？' })
    .then(() => showSuccessToast('已确认'))
    .catch(() => showToast('已取消'))
}
</script>

<style>
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--w-fill-light, #f1f5f9);
}

.mobile-stage {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 12px;
  box-sizing: border-box;
}

.mobile-phone {
  width: 390px;
  max-width: 100%;
  height: 760px;
  max-height: 92vh;
  display: flex;
  flex-direction: column;
  border-radius: 32px;
  border: 8px solid #1e293b;
  overflow: hidden;
  background: var(--w-fill-light, #f7f8fa);
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.22);
}

.mobile-phone__body {
  flex: 1;
  overflow-y: auto;
}

.banner-card {
  height: 132px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  color: #ffffff;
  box-sizing: border-box;
}

.banner-card span {
  font-size: 13px;
  opacity: 0.9;
}
</style>
