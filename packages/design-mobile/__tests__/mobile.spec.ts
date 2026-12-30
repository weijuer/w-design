import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { describe, expect, it } from 'vitest'
import WDesignMobile, {
  WDesignMobileResolver,
  WmActionSheet,
  WmButton,
  WmCalendar,
  WmCascader,
  WmCell,
  WmCellGroup,
  WmConfigProvider,
  WmDialog,
  WmField,
  WmForm,
  WmNavBar,
  WmPicker,
  WmPopup,
  WmPullRefresh,
  WmRollingText,
  WmSearch,
  WmSegmented,
  WmSignature,
  WmStepper,
  WmSwipe,
  WmSwipeCell,
  WmSwipeItem,
  WmSwitch,
  WmTab,
  WmTabbar,
  WmTabbarItem,
  WmTabs,
  WmTag,
  WmUploader
} from '../src'

describe('w-design-mobile', () => {
  it('installs all mobile components cleanly', () => {
    const app = createSSRApp({ render: () => h('div') })
    app.use(WDesignMobile)
    expect(app.component('WmButton')).toBeDefined()
    expect(app.component('WmNavBar')).toBeDefined()
    expect(app.component('WmTabbar')).toBeDefined()
    expect(app.component('WmPopup')).toBeDefined()
    expect(app.component('WmConfigProvider')).toBeDefined()
    expect(app.component('WmPullRefresh')).toBeDefined()
    expect(app.component('WmSwipeCell')).toBeDefined()
    expect(app.component('WmCascader')).toBeDefined()
    expect(app.component('WmCalendar')).toBeDefined()
    expect(app.component('WmUploader')).toBeDefined()
    expect(app.component('WmPasswordInput')).toBeDefined()
    expect(app.component('WmNumberKeyboard')).toBeDefined()
    expect(app.component('WmSidebar')).toBeDefined()
    expect(app.component('WmSidebarItem')).toBeDefined()
    expect(app.component('WmIndexBar')).toBeDefined()
    expect(app.component('WmIndexAnchor')).toBeDefined()
    expect(app.component('WmPagination')).toBeDefined()
    expect(app.component('WmHighlight')).toBeDefined()
    expect(app.component('WmShareSheet')).toBeDefined()
    expect(app.component('WmSubmitBar')).toBeDefined()
    expect(app.component('WmActionBar')).toBeDefined()
    expect(app.component('WmActionBarIcon')).toBeDefined()
    expect(app.component('WmActionBarButton')).toBeDefined()
    expect(app.component('WmTextEllipsis')).toBeDefined()
    expect(app.component('WmFloatingBubble')).toBeDefined()
    expect(app.component('WmWatermark')).toBeDefined()
    expect(app.component('WmSpace')).toBeDefined()
    expect(app.component('WmRow')).toBeDefined()
    expect(app.component('WmCol')).toBeDefined()
    expect(app.component('WmSteps')).toBeDefined()
    expect(app.component('WmStep')).toBeDefined()
    expect(app.component('WmCircle')).toBeDefined()
    expect(app.component('WmPopover')).toBeDefined()
    expect(app.component('WmDropdownMenu')).toBeDefined()
    expect(app.component('WmDropdownItem')).toBeDefined()
    expect(app.component('WmNotify')).toBeDefined()
    expect(app.component('WmImagePreview')).toBeDefined()
    expect(app.component('WmDatePicker')).toBeDefined()
    expect(app.component('WmTimePicker')).toBeDefined()
    expect(app.component('WmCard')).toBeDefined()
    expect(app.component('WmTreeSelect')).toBeDefined()
    expect(app.component('WmFloatingPanel')).toBeDefined()
    expect(app.component('WmForm')).toBeDefined()
    expect(app.component('WmSegmented')).toBeDefined()
    expect(app.component('WmSignature')).toBeDefined()
    expect(app.component('WmRollingText')).toBeDefined()
  })

  it('renders core mobile components in SSR without errors', async () => {
    const App = defineComponent({
      setup() {
        return () =>
          h(
            WmConfigProvider,
            { theme: 'dark', themeOverrides: { primaryColor: '#1677ff' } },
            {
              default: () => [
                h(WmNavBar, { title: '移动端首页', leftArrow: true }),
                h(WmSearch, { modelValue: '', placeholder: '搜索内容' }),
                h(
                  WmCellGroup,
                  { inset: true },
                  {
                    default: () => [
                      h(WmCell, { title: '通知设置', isLink: true, value: '已开启' }),
                      h(WmField, { modelValue: 'demo', label: '昵称' })
                    ]
                  }
                ),
                h(
                  WmTabs,
                  { modelValue: 0 },
                  {
                    default: () => [
                      h(WmTab, { name: 0, title: '推荐' }, () => '推荐内容'),
                      h(WmTab, { name: 1, title: '关注' }, () => '关注内容')
                    ]
                  }
                ),
                h(WmButton, { type: 'primary', round: true, block: true }, () => '提交'),
                h(WmTag, { type: 'success' }, () => '已完成'),
                h(WmSwitch, { modelValue: true }),
                h(WmStepper, { modelValue: 2 }),
                h(WmPicker, {
                  columns: [
                    { text: '上海', value: 'sh' },
                    { text: '北京', value: 'bj' }
                  ]
                }),
                h(WmCascader, {
                  options: [
                    { text: '浙江', value: 'zj', children: [{ text: '杭州', value: 'hz' }] }
                  ]
                }),
                h(WmCalendar, { type: 'single' }),
                h(WmUploader, { modelValue: [] }),
                h(WmPullRefresh, { modelValue: false }, () => '内容区'),
                h(WmSwipe, null, {
                  default: () => [
                    h(WmSwipeItem, null, () => 'Slide 1'),
                    h(WmSwipeItem, null, () => 'Slide 2')
                  ]
                }),
                h(WmSwipeCell, null, { default: () => '左滑操作', right: () => '删除' }),
                h(
                  WmTabbar,
                  { modelValue: 0 },
                  {
                    default: () => [
                      h(WmTabbarItem, { name: 0, icon: 'home' }, () => '首页'),
                      h(WmTabbarItem, { name: 1, icon: 'user' }, () => '我的')
                    ]
                  }
                )
              ]
            }
          )
      }
    })

    const html = await renderToString(createSSRApp(App))
    expect(html).toContain('移动端首页')
    expect(html).toContain('wm-config-provider')
    expect(html).toContain('data-theme="dark"')
    expect(html).toContain('--color-primary:#1677ff')
    expect(html).toContain('提交')
    expect(html).toContain('wm-tabbar')
  })

  it('renders mobile teleport overlays in SSR context', async () => {
    const app = createSSRApp({
      render: () => [
        h(WmPopup, { show: true, position: 'bottom', round: true }, () => '弹层内容'),
        h(WmActionSheet, {
          show: true,
          actions: [{ name: '分享' }, { name: '删除', color: '#ff4d4f' }]
        }),
        h(WmDialog, { show: true, title: '提示', message: '确认操作？', showCancelButton: true })
      ]
    })

    const ctx: { teleports?: Record<string, string> } = {}
    await renderToString(app, ctx)
    expect(ctx.teleports?.body).toContain('弹层内容')
    expect(ctx.teleports?.body).toContain('分享')
    expect(ctx.teleports?.body).toContain('确认操作？')
  })

  it('resolves Wm* components via WDesignMobileResolver', () => {
    const resolver = WDesignMobileResolver()
    expect(resolver.resolve('WmButton')).toMatchObject({
      name: 'WmButton',
      as: 'WmButton',
      from: 'w-design-mobile',
      sideEffects: ['w-design-mobile/es/components/button/style/index.css']
    })
    expect(resolver.resolve('WButton')).toBeUndefined()
  })

  it('supports custom prefix global registration', () => {
    const app = createSSRApp({ render: () => h('div') })
    app.use(WDesignMobile, { prefix: 'MyM' })
    expect(app.component('MyMButton')).toBeDefined()
    expect(app.component('MyMNavBar')).toBeDefined()
  })

  it('renders commercial mobile components (Form, Segmented, Signature, RollingText) in SSR', async () => {
    const app = createSSRApp({
      render: () => [
        h(WmForm, null, {
          default: () => h(WmField, { modelValue: '13800138000', name: 'phone', label: '手机号' })
        }),
        h(WmSegmented, { modelValue: 'week', options: ['day', 'week', 'month'] }),
        h(WmSignature, { placeholder: '请手写签名' }),
        h(WmRollingText, { startNum: 0, targetNum: 1280 })
      ]
    })
    const html = await renderToString(app)
    expect(html).toContain('wm-form')
    expect(html).toContain('wm-segmented')
    expect(html).toContain('wm-signature')
    expect(html).toContain('wm-rolling-text')
  })
})
