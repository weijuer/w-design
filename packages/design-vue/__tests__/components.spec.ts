import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import WDesignVue, {
  WAlert,
  WAnchor,
  WBackTop,
  WBanner,
  WBreadcrumb,
  WBreadcrumbItem,
  WButton,
  WCalendar,
  WCard,
  WCarousel,
  WCascader,
  WCheckboxGroup,
  WCollapse,
  WCollapseItem,
  WColorPicker,
  WCommand,
  WCountdown,
  WDatePicker,
  WDescriptions,
  WDescriptionsItem,
  WDetails,
  WDrawer,
  WDropdown,
  WDropdownItem,
  WEmpty,
  WForm,
  WFormItem,
  WGrid,
  WGridItem,
  WHoverCard,
  WIcon,
  WInputMask,
  WLink,
  WMarquee,
  WMenu,
  WMenuItem,
  WNotification,
  WPageHeader,
  WPopconfirm,
  WPopover,
  WPreview,
  WProgress,
  WRadioGroup,
  WRate,
  WResult,
  WScrollShadow,
  WSegmented,
  WSelect,
  WSkeleton,
  WSlider,
  WSnippet,
  WSparkline,
  WStatistic,
  WStatus,
  WStep,
  WSteps,
  WSwitch,
  WTab,
  WTable,
  WTabs,
  WTagInput,
  WTimePicker,
  WTimeline,
  WTimelineItem,
  WTooltip,
  WTransfer,
  WTree,
  WUser,
  WWatermark,
  alert,
  message,
  modal,
  notification
} from 'w-design-vue'
import components from '../components'

describe('w-design-vue registry', () => {
  it('exports all registered components with install method', () => {
    expect(components.length).toBeGreaterThanOrEqual(45)
    for (const comp of components) {
      expect((comp as any).name).toBeTruthy()
      expect(typeof (comp as any).install).toBe('function')
    }
  })

  it('registers key components via app.use(WDesignVue)', () => {
    const app = createSSRApp({ render: () => h('div') })
    app.use(WDesignVue)

    expect(app.component('WButton')).toBeDefined()
    expect(app.component('WAlert')).toBeDefined()
    expect(app.component('WSwitch')).toBeDefined()
    expect(app.component('WRadio')).toBeDefined()
    expect(app.component('WSelect')).toBeDefined()
    expect(app.component('WTable')).toBeDefined()
    expect(app.component('WTabs')).toBeDefined()
    expect(app.component('WTooltip')).toBeDefined()
    expect(app.component('WTree')).toBeDefined()
    expect(app.component('WUploader')).toBeDefined()
    expect(app.component('WDrawer')).toBeDefined()
    expect(app.component('WForm')).toBeDefined()
    expect(app.component('WFormItem')).toBeDefined()
    expect(app.component('WMessage')).toBeDefined()
    expect(app.component('WPopover')).toBeDefined()
    expect(app.component('WPopconfirm')).toBeDefined()
    expect(app.component('WEmpty')).toBeDefined()
    expect(app.component('WSkeleton')).toBeDefined()
    expect(app.component('WDropdown')).toBeDefined()
    expect(app.component('WDropdownItem')).toBeDefined()
    expect(app.component('WSteps')).toBeDefined()
    expect(app.component('WStep')).toBeDefined()
    expect(app.component('WTimeline')).toBeDefined()
    expect(app.component('WTimelineItem')).toBeDefined()
    expect(app.component('WDescriptions')).toBeDefined()
    expect(app.component('WDescriptionsItem')).toBeDefined()
    expect(app.component('WResult')).toBeDefined()
    expect(app.component('WBackTop')).toBeDefined()
    expect(app.component('WSlider')).toBeDefined()
    expect(app.component('WRate')).toBeDefined()
    expect(app.component('WNotification')).toBeDefined()
    expect(app.component('WStatistic')).toBeDefined()
    expect(app.component('WAnchor')).toBeDefined()
    expect(app.component('WDatePicker')).toBeDefined()
    expect(app.component('WTimePicker')).toBeDefined()
    expect(app.component('WColorPicker')).toBeDefined()
    expect(app.config.globalProperties.$message).toBe(message)
    expect(app.config.globalProperties.$notify).toBe(notification)
  })
})

describe('w-design-vue SSR rendering', () => {
  it('renders WIcon inline SVG from @w-design/icons', async () => {
    const html = await renderToString(
      createSSRApp({
        render: () => h(WIcon, { name: 'check-outlined' })
      })
    )
    expect(html).toContain('<svg')
    expect(html).toContain('<path')
    const slotIconHtml = await renderToString(
      createSSRApp({
        render: () => h(WIcon, { size: 'large' }, () => h('svg', { viewBox: '0 0 24 24' }))
      })
    )
    expect(slotIconHtml).toContain('w-icon--large')
    expect(slotIconHtml).toContain('<svg')
  })

  it('renders core layout, data entry, feedback, and navigation components without SSR errors', async () => {
    const samples = [
      ['WInput', { modelValue: 'hello', placeholder: 'Type...' }],
      ['WInputNumber', { modelValue: 3 }],
      ['WInputPassword', { modelValue: 'secret' }],
      ['WInputSearch', { modelValue: 'query' }],
      ['WTextarea', { modelValue: 'text' }],
      ['WBadge', { value: 5 }],
      ['WAvatar', { text: 'WJ' }],
      ['WChip', {}],
      ['WCard', { title: 'Card' }],
      ['WDivider', {}],
      ['WProgress', { value: 60 }],
      ['WSpinner', {}],
      ['WPagination', { total: 50, current: 1 }],
      ['WGuide', { modelValue: false, steps: [] }]
    ] as const

    for (const [name, props] of samples) {
      const app = createSSRApp({
        render: () => h((WDesignVue as any).components?.[name] ?? name, props)
      })
      app.use(WDesignVue)
      const Comp = app.component(name)!
      expect(Comp).toBeDefined()
      const html = await renderToString(createSSRApp({ render: () => h(Comp, props) }))
      expect(typeof html).toBe('string')
    }
  })

  it('renders WButton with default slot and disabled state', async () => {
    const app = createSSRApp({
      render: () => h(WButton, { type: 'primary', disabled: true }, () => 'Submit')
    })
    const html = await renderToString(app)
    expect(html).toContain('class="w-button')
    expect(html).toContain('disabled')
    expect(html).toContain('Submit')
  })

  it('renders WAlert with title and description', async () => {
    const app = createSSRApp({
      render: () =>
        h(WAlert, {
          type: 'success',
          title: 'Saved',
          description: 'Your changes have been saved.'
        })
    })
    const html = await renderToString(app)
    expect(html).toContain('w-alert')
    expect(html).toContain('role="alert"')
    expect(html).toContain('Saved')
    expect(html).toContain('Your changes have been saved.')
  })

  it('renders WSwitch with checkbox role/input', async () => {
    const app = createSSRApp({
      render: () => h(WSwitch, { modelValue: true }, () => 'Enable')
    })
    const html = await renderToString(app)
    expect(html).toContain('w-switch')
    expect(html).toContain('type="checkbox"')
    expect(html).toContain('role="switch"')
    expect(html).toContain('Enable')
  })

  it('renders WTree with treeData', async () => {
    const app = createSSRApp({
      render: () =>
        h(WTree, {
          treeData: [{ key: '1', title: 'Node 1', children: [{ key: '1-1', title: 'Child 1' }] }]
        })
    })
    const html = await renderToString(app)
    expect(html).toContain('role="tree"')
    expect(html).toContain('role="treeitem"')
    expect(html).toContain('Node 1')
    expect(html).toContain('Child 1')
  })

  it('renders WTooltip with trigger content', async () => {
    const app = createSSRApp({
      render: () => h(WTooltip, { content: 'Tip text' }, () => 'Hover me')
    })
    const html = await renderToString(app)
    expect(html).toContain('w-tooltip__target-wrapper')
    expect(html).toContain('Hover me')
  })

  it('renders WDrawer, WForm, WPopover, WPopconfirm, WEmpty, WSkeleton', async () => {
    const drawerCtx: Record<string, any> = {}
    await renderToString(
      createSSRApp({
        render: () => h(WDrawer, { modelValue: true, title: 'Settings' }, () => 'Body')
      }),
      drawerCtx
    )
    expect(drawerCtx.teleports?.body).toContain('role="dialog"')
    expect(drawerCtx.teleports?.body).toContain('Settings')

    const formHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WForm, { model: { name: '' }, rules: { name: { required: true } } }, () =>
            h(WFormItem, { label: 'Username', prop: 'name' }, () => 'Input')
          )
      })
    )
    expect(formHtml).toContain('w-form')
    expect(formHtml).toContain('Username')
    expect(formHtml).toContain('is-required')

    const popoverHtml = await renderToString(
      createSSRApp({
        render: () => h(WPopover, { title: 'Info', content: 'Details' }, () => 'Trigger')
      })
    )
    expect(popoverHtml).toContain('w-popover__trigger')
    expect(popoverHtml).toContain('Trigger')

    const popconfirmHtml = await renderToString(
      createSSRApp({
        render: () => h(WPopconfirm, { title: 'Confirm delete?' }, () => 'Delete')
      })
    )
    expect(popconfirmHtml).toContain('Delete')

    const emptyHtml = await renderToString(
      createSSRApp({
        render: () => h(WEmpty, { description: 'Nothing here' })
      })
    )
    expect(emptyHtml).toContain('w-empty')
    expect(emptyHtml).toContain('Nothing here')

    const skeletonHtml = await renderToString(
      createSSRApp({
        render: () => h(WSkeleton, { loading: true, rows: 2 })
      })
    )
    expect(skeletonHtml).toContain('w-skeleton')
    expect(skeletonHtml).toContain('aria-busy="true"')
  })

  it('renders WDropdown, WSteps, WTimeline, WDescriptions, WResult, WBackTop, WSlider, WRate', async () => {
    const dropdownHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WDropdown, null, {
            default: () => 'Actions',
            dropdown: () => h(WDropdownItem, { command: 'edit' }, () => 'Edit')
          })
      })
    )
    expect(dropdownHtml).toContain('Actions')

    const stepsHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WSteps, { active: 1 }, () => [
            h(WStep, { title: 'Step 1' }),
            h(WStep, { title: 'Step 2' })
          ])
      })
    )
    expect(stepsHtml).toContain('w-steps')
    expect(stepsHtml).toContain('Step 1')
    expect(stepsHtml).toContain('is-finish')
    expect(stepsHtml).toContain('is-process')

    const timelineHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WTimeline, null, () => h(WTimelineItem, { timestamp: '2026-12-08' }, () => 'Released'))
      })
    )
    expect(timelineHtml).toContain('w-timeline')
    expect(timelineHtml).toContain('2026-12-08')
    expect(timelineHtml).toContain('Released')

    const descHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WDescriptions, { title: 'User Info', border: true }, () =>
            h(WDescriptionsItem, { label: 'Name' }, () => 'Alice')
          )
      })
    )
    expect(descHtml).toContain('w-descriptions')
    expect(descHtml).toContain('User Info')
    expect(descHtml).toContain('Alice')

    const resultHtml = await renderToString(
      createSSRApp({
        render: () => h(WResult, { status: 'success', title: 'Done' })
      })
    )
    expect(resultHtml).toContain('w-result--success')
    expect(resultHtml).toContain('Done')

    const backTopHtml = await renderToString(
      createSSRApp({
        render: () => h(WBackTop)
      })
    )
    expect(backTopHtml).toContain('w-back-top')

    const sliderHtml = await renderToString(
      createSSRApp({
        render: () => h(WSlider, { modelValue: 40, showValue: true })
      })
    )
    expect(sliderHtml).toContain('type="range"')
    expect(sliderHtml).toContain('40')

    const rateHtml = await renderToString(
      createSSRApp({
        render: () => h(WRate, { modelValue: 4, showText: true })
      })
    )
    expect(rateHtml).toContain('role="radiogroup"')
    expect(rateHtml).toContain('aria-checked="true"')

    const statHtml = await renderToString(
      createSSRApp({
        render: () => h(WStatistic, { title: 'Revenue', value: 12345.6, precision: 2, prefix: '$' })
      })
    )
    expect(statHtml).toContain('12,345.60')
    expect(statHtml).toContain('$')

    const dateHtml = await renderToString(
      createSSRApp({
        render: () => h(WDatePicker, { modelValue: '2026-12-09', label: 'Date' })
      })
    )
    expect(dateHtml).toContain('w-date-picker__input')
    expect(dateHtml).toContain('2026-12-09')

    const timeHtml = await renderToString(
      createSSRApp({
        render: () => h(WTimePicker, { modelValue: '09:30', label: 'Time' })
      })
    )
    expect(timeHtml).toContain('w-time-picker__input')
    expect(timeHtml).toContain('09:30')

    const colorHtml = await renderToString(
      createSSRApp({
        render: () => h(WColorPicker, { modelValue: '#4827ec', presets: ['#4827ec'] })
      })
    )
    expect(colorHtml).toContain('w-color-picker__swatch')
    expect(colorHtml).toContain('#4827ec')

    const notifHtml = await renderToString(
      createSSRApp({
        render: () => h(WNotification, { title: 'Notice', message: 'Hello' })
      })
    )
    expect(notifHtml).toContain('role="alert"')
    expect(notifHtml).toContain('Notice')

    const alertSlotHtml = await renderToString(
      createSSRApp({
        render: () => h(WAlert, { type: 'error' }, () => 'Error text')
      })
    )
    expect(alertSlotHtml).toContain('w-alert__error')
    expect(alertSlotHtml).toContain('Error text')

    const progressHtml = await renderToString(
      createSSRApp({
        render: () => h(WProgress, { percent: 80, type: 'success', color: '#67c23a' })
      })
    )
    expect(progressHtml).toContain('80%')
    expect(progressHtml).toContain('#67c23a')

    const detailsHtml = await renderToString(
      createSSRApp({
        render: () => h(WDetails, { summary: 'Info', open: true }, () => 'Details body')
      })
    )
    expect(detailsHtml).toContain('open')
    expect(detailsHtml).toContain('Details body')

    const cardHtml = await renderToString(
      createSSRApp({
        render: () => h(WCard, { title: 'Card', actions: ['Edit', 'Delete'] }, () => 'Body')
      })
    )
    expect(cardHtml).toContain('w-card__actions')
    expect(cardHtml).toContain('Edit')

    const gridHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WGrid, { columns: 3, gap: 12 }, () => [
            h(WGridItem, null, () => '1'),
            h(WGridItem, null, () => '2')
          ])
      })
    )
    expect(gridHtml).toContain('repeat(3, minmax(0, 1fr))')
    expect(gridHtml).toContain('12px')

    const collapseHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WCollapse, null, () => h(WCollapseItem, { title: 'Panel 1' }, () => 'Body 1'))
      })
    )
    expect(collapseHtml).toContain('w-collapse')
    expect(collapseHtml).toContain('Panel 1')

    const menuHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WMenu, { modelValue: '1' }, () => h(WMenuItem, { name: '1' }, () => 'Item 1'))
      })
    )
    expect(menuHtml).toContain('w-menu__list')
    expect(menuHtml).toContain('Item 1')

    const checkboxGroupHtml = await renderToString(
      createSSRApp({
        render: () => h(WCheckboxGroup, { modelValue: ['a'], options: ['a', 'b'] })
      })
    )
    expect(checkboxGroupHtml).toContain('w-checkbox__group')

    const radioGroupHtml = await renderToString(
      createSSRApp({
        render: () => h(WRadioGroup, { modelValue: 'a', options: ['a', 'b'] })
      })
    )
    expect(radioGroupHtml).toContain('w-radio__group')

    const selectHtml = await renderToString(
      createSSRApp({
        render: () => h(WSelect, { modelValue: '1', options: [{ label: 'One', value: '1' }] })
      })
    )
    expect(selectHtml).toContain('w-select')

    const tableHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WTable, {
            columns: [{ title: 'Name', key: 'name' }],
            rows: [{ id: 1, name: 'Alice' }]
          })
      })
    )
    expect(tableHtml).toContain('w-table')
    expect(tableHtml).toContain('Alice')

    const tabsHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WTabs, { modelValue: 0 }, () => [h(WTab, { title: 'Tab 1' }, () => 'Content 1')])
      })
    )
    expect(tabsHtml).toContain('w-tabs')
    expect(tabsHtml).toContain('Content 1')

    const breadcrumbHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WBreadcrumb, null, () => [
            h(WBreadcrumbItem, null, () => 'Home'),
            h(WBreadcrumbItem, null, () => 'Page')
          ])
      })
    )
    expect(breadcrumbHtml).toContain('w-breadcrumb__list')
    expect(breadcrumbHtml).toContain('Home')

    const scrollShadowHtml = await renderToString(
      createSSRApp({
        render: () => h(WScrollShadow, null, () => 'Scrollable')
      })
    )
    expect(scrollShadowHtml).toContain('w-scroll-shadow')

    const previewHtml = await renderToString(
      createSSRApp({
        render: () => h(WPreview, { title: 'Demo' }, () => 'Preview body')
      })
    )
    expect(previewHtml).toContain('w-preview')

    const maskHtml = await renderToString(
      createSSRApp({
        render: () => h(WInputMask, { modelValue: '', mask: '1111' })
      })
    )
    expect(maskHtml).toContain('w-input-mask')

    const cascaderHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WCascader, {
            modelValue: [],
            options: [{ label: '浙江', value: 'zj' }]
          })
      })
    )
    expect(cascaderHtml).toContain('w-cascader')

    const transferHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WTransfer, {
            modelValue: ['1'],
            data: [
              { key: '1', label: '选项一' },
              { key: '2', label: '选项二' }
            ]
          })
      })
    )
    expect(transferHtml).toContain('w-transfer')

    const carouselHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WCarousel, {
            items: [{ title: 'Slide 1' }, { title: 'Slide 2' }]
          })
      })
    )
    expect(carouselHtml).toContain('w-carousel')

    const anchorHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WAnchor, {
            items: [{ key: 'sec-1', title: 'Section 1', href: '#sec-1' }]
          })
      })
    )
    expect(anchorHtml).toContain('w-anchor')

    expect(typeof modal.confirm).toBe('function')
    expect(typeof alert.primary).toBe('function')

    const linkHtml = await renderToString(
      createSSRApp({ render: () => h(WLink, { href: '#doc', external: true }, () => 'Docs') })
    )
    expect(linkHtml).toContain('w-link')

    const snippetHtml = await renderToString(
      createSSRApp({ render: () => h(WSnippet, { code: 'pnpm test' }) })
    )
    expect(snippetHtml).toContain('w-snippet')

    const userHtml = await renderToString(
      createSSRApp({ render: () => h(WUser, { name: 'Alice', description: 'Engineer' }) })
    )
    expect(userHtml).toContain('w-user')

    const segmentedHtml = await renderToString(
      createSSRApp({
        render: () => h(WSegmented, { modelValue: 'Day', options: ['Day', 'Week'] })
      })
    )
    expect(segmentedHtml).toContain('w-segmented')

    const dateRangeHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WDatePicker, {
            modelValue: ['2026-12-01', '2026-12-10'],
            range: true,
            showTime: true
          })
      })
    )
    expect(dateRangeHtml).toContain('2026-12-01 至 2026-12-10')

    const tagInputHtml = await renderToString(
      createSSRApp({
        render: () => h(WTagInput, { modelValue: ['Vue', 'TS'] })
      })
    )
    expect(tagInputHtml).toContain('w-tag-input')
    expect(tagInputHtml).toContain('Vue')

    const calendarHtml = await renderToString(
      createSSRApp({
        render: () => h(WCalendar, { modelValue: '2026-12-10' })
      })
    )
    expect(calendarHtml).toContain('w-calendar')

    const countdownHtml = await renderToString(
      createSSRApp({
        render: () =>
          h(WCountdown, {
            title: 'Timer',
            value: Date.now() + 60000,
            format: 'HH:mm:ss'
          })
      })
    )
    expect(countdownHtml).toContain('w-countdown')
    expect(countdownHtml).toContain('Timer')

    const watermarkHtml = await renderToString(
      createSSRApp({
        render: () => h(WWatermark, { content: 'Confidential' }, () => 'Body')
      })
    )
    expect(watermarkHtml).toContain('w-watermark')
    expect(watermarkHtml).toContain('Body')

    const sparklineHtml = await renderToString(
      createSSRApp({
        render: () => h(WSparkline, { data: [12, 24, 18, 36], type: 'area' })
      })
    )
    expect(sparklineHtml).toContain('w-sparkline')

    const bannerHtml = await renderToString(
      createSSRApp({
        render: () => h(WBanner, { title: 'Notice', description: 'Hello' })
      })
    )
    expect(bannerHtml).toContain('w-banner')
    expect(bannerHtml).toContain('Notice')

    const commandHtml = await renderToString(
      createSSRApp({
        render: () => h(WCommand, { modelValue: false, items: [{ id: '1', title: 'Go' }] })
      })
    )
    expect(commandHtml).toContain('teleport')

    const statusHtml = await renderToString(
      createSSRApp({
        render: () => h(WStatus, { type: 'success', label: 'Online', pulse: true })
      })
    )
    expect(statusHtml).toContain('w-status')
    expect(statusHtml).toContain('Online')

    const pageHeaderHtml = await renderToString(
      createSSRApp({
        render: () => h(WPageHeader, { title: 'Dashboard', subtitle: 'Overview' })
      })
    )
    expect(pageHeaderHtml).toContain('w-page-header')
    expect(pageHeaderHtml).toContain('Dashboard')

    const hoverCardHtml = await renderToString(
      createSSRApp({
        render: () => h(WHoverCard, {}, { trigger: () => 'Trigger', default: () => 'Preview' })
      })
    )
    expect(hoverCardHtml).toContain('w-hover-card')
    expect(hoverCardHtml).toContain('Trigger')

    const marqueeHtml = await renderToString(
      createSSRApp({
        render: () => h(WMarquee, {}, () => 'Scrolling Item')
      })
    )
    expect(marqueeHtml).toContain('w-marquee')
    expect(marqueeHtml).toContain('Scrolling Item')
  })
})
