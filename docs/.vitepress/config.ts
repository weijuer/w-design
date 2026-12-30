import path from 'node:path'
import type { UserConfig } from 'vite'
import { createVuePreviewPlugin } from './plugins/vuePreview'

const vuePreview = createVuePreviewPlugin({
  importMap: {
    'w-design-vue': {
      from: 'w-design-vue',
      styles: ['w-design-vue/style.css']
    },
    'w-design-mobile': {
      from: 'w-design-mobile',
      styles: ['w-design-mobile/style.css']
    }
  }
})

export default {
  base: process.env.VITEPRESS_BASE || '/',
  title: 'W.Design Vue',
  description: 'A Vue 3 component library with simple, elegant design',
  themeConfig: {
    nav: [
      { text: '快速开始', link: '/' },
      { text: 'PC 组件', link: '/components/' },
      { text: '移动端组件', link: '/mobile/' },
      { text: 'Admin 运营中台', link: '/admin/', target: '_blank' },
      { text: 'Web 门户示例', link: '/web/', target: '_blank' }
    ],
    sidebar: {
      '/components/': [
        {
          title: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Icon 图标', link: '/components/icon' },
            { text: 'Badge 徽标', link: '/components/badge' },
            { text: 'Avatar 头像', link: '/components/avatar' },
            { text: 'Chip 标签', link: '/components/chip' },
            { text: 'Divider 分割线', link: '/components/divider' },
            { text: 'Space 间距', link: '/components/space' },
            { text: 'Link 链接', link: '/components/link' },
            { text: 'Snippet 代码片段', link: '/components/snippet' },
            { text: 'Code 行内代码', link: '/components/code' },
            { text: 'CircularProgress 环形进度', link: '/components/circular-progress' },
            { text: 'Toggle 切换按钮', link: '/components/toggle' }
          ]
        },
        {
          title: '表单组件',
          items: [
            { text: 'Form 表单', link: '/components/form' },
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Textarea 文本域', link: '/components/textarea' },
            { text: 'Checkbox 复选框', link: '/components/checkbox' },
            { text: 'Radio 单选框', link: '/components/radio' },
            { text: 'Switch 开关', link: '/components/switch' },
            { text: 'Select 选择器', link: '/components/select' },
            { text: 'Cascader 级联选择', link: '/components/cascader' },
            { text: 'Transfer 穿梭框', link: '/components/transfer' },
            { text: 'TagInput 标签输入', link: '/components/tag-input' },
            { text: 'Calendar 日历', link: '/components/calendar' },
            { text: 'InputNumber 数字输入', link: '/components/input-number' },
            { text: 'InputPassword 密码输入', link: '/components/input-password' },
            { text: 'InputSearch 搜索框', link: '/components/input-search' },
            { text: 'InputMask 掩码输入', link: '/components/input-mask' },
            { text: 'Slider 滑块', link: '/components/slider' },
            { text: 'Rate 评分', link: '/components/rate' },
            { text: 'DatePicker 日期选择', link: '/components/date-picker' },
            { text: 'TimePicker 时间选择', link: '/components/time-picker' },
            { text: 'ColorPicker 颜色选择', link: '/components/color-picker' },
            { text: 'Uploader 文件上传', link: '/components/uploader' }
          ]
        },
        {
          title: '反馈组件',
          items: [
            { text: 'Alert 警告', link: '/components/alert' },
            { text: 'Message 全局提示', link: '/components/message' },
            { text: 'Toast 轻提示卡片', link: '/components/toast' },
            { text: 'Modal 弹窗', link: '/components/modal' },
            { text: 'Drawer 抽屉', link: '/components/drawer' },
            { text: 'Sheet 弹出面板', link: '/components/sheet' },
            { text: 'Popover 气泡卡片', link: '/components/popover' },
            { text: 'HoverCard 悬停卡片', link: '/components/hover-card' },
            { text: 'Popconfirm 气泡确认', link: '/components/popconfirm' },
            { text: 'Tooltip 文字提示', link: '/components/tooltip' },
            { text: 'Progress 进度条', link: '/components/progress' },
            { text: 'Spinner 加载中', link: '/components/spinner' },
            { text: 'Skeleton 骨架屏', link: '/components/skeleton' },
            { text: 'Empty 空状态', link: '/components/empty' },
            { text: 'Result 结果', link: '/components/result' },
            { text: 'Details 详情', link: '/components/details' }
          ]
        },
        {
          title: '导航组件',
          items: [
            { text: 'Menu 菜单', link: '/components/menu' },
            { text: 'Command 命令面板', link: '/components/command' },
            { text: 'Dropdown 下拉菜单', link: '/components/dropdown' },
            { text: 'Tabs 标签页', link: '/components/tabs' },
            { text: 'Segmented 分段控制', link: '/components/segmented' },
            { text: 'Breadcrumb 面包屑', link: '/components/breadcrumb' },
            { text: 'Anchor 锚点', link: '/components/anchor' },
            { text: 'Steps 步骤条', link: '/components/steps' },
            { text: 'Pagination 分页', link: '/components/pagination' },
            { text: 'BackTop 回到顶部', link: '/components/back-top' }
          ]
        },
        {
          title: '布局组件',
          items: [
            { text: 'Layout 布局', link: '/components/layout' },
            { text: 'PageHeader 页头', link: '/components/page-header' },
            { text: 'Grid 网格', link: '/components/grid' },
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Collapse 折叠', link: '/components/collapse' },
            { text: 'ScrollShadow 滚动阴影', link: '/components/scroll-shadow' },
            { text: 'LiquidGlass 液态玻璃', link: '/components/liquid-glass' },
            { text: 'Preview 代码预览框', link: '/components/preview' }
          ]
        },
        {
          title: 'Pro 级业务组件',
          items: [
            { text: 'KpiCard 指标卡片', link: '/components/kpi-card' },
            { text: 'DataToolbar 数据工具栏', link: '/components/data-toolbar' },
            { text: 'SettingCard 设置项卡片', link: '/components/setting-card' },
            { text: 'ChecklistCard 任务清单卡', link: '/components/checklist-card' },
            { text: 'PromptInput AI 提示词框', link: '/components/prompt-input' },
            { text: 'PromptSuggestions 提示词引导', link: '/components/prompt-suggestions' },
            { text: 'ChatBubble AI 对话气泡', link: '/components/chat-bubble' },
            { text: 'ChatMessage AI 对话消息', link: '/components/chat-message' },
            { text: 'PricingCard 定价卡片', link: '/components/pricing-card' },
            { text: 'FilterBar 多维筛选栏', link: '/components/filter-bar' },
            { text: 'ActivityFeed 动态时间流', link: '/components/activity-feed' },
            { text: 'PlanUsage 套餐配额卡', link: '/components/plan-usage' }
          ]
        },
        {
          title: 'Charts 数据可视化',
          items: [
            { text: 'BarChart 柱状图', link: '/components/bar-chart' },
            { text: 'LineChart 折线面积图', link: '/components/line-chart' },
            { text: 'DonutChart 环形分布图', link: '/components/donut-chart' },
            { text: 'Sparkline 迷你趋势图', link: '/components/sparkline' }
          ]
        },
        {
          title: '数据展示与引导',
          items: [
            { text: 'Table 表格', link: '/components/table' },
            { text: 'Tree 树形控件', link: '/components/tree' },
            { text: 'VirtualList 虚拟列表', link: '/components/virtual-list' },
            { text: 'Splitter 分割面板', link: '/components/splitter' },
            { text: 'FloatButton 悬浮按钮', link: '/components/float-button' },
            { text: 'Descriptions 描述列表', link: '/components/descriptions' },
            { text: 'Statistic 统计数值', link: '/components/statistic' },
            { text: 'Sparkline 迷你趋势图', link: '/components/sparkline' },
            { text: 'Status 状态指示器', link: '/components/status' },
            { text: 'Countdown 倒计时', link: '/components/countdown' },
            { text: 'Watermark 水印', link: '/components/watermark' },
            { text: 'Banner 公告横幅', link: '/components/banner' },
            { text: 'Timeline 时间轴', link: '/components/timeline' },
            { text: 'Carousel 轮播图', link: '/components/carousel' },
            { text: 'Marquee 无限跑马灯', link: '/components/marquee' },
            { text: 'Image 图片', link: '/components/image' },
            { text: 'User 用户信息', link: '/components/user' },
            { text: 'Keyboard 键盘', link: '/components/keyboard' },
            { text: 'Guide 引导', link: '/components/guide' }
          ]
        }
      ],
      '/mobile/': [
        {
          title: '开发指南',
          items: [
            { text: '介绍与快速开始', link: '/mobile/' },
            { text: 'ConfigProvider 全局定制', link: '/mobile/config-provider' }
          ]
        },
        {
          title: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/mobile/button' },
            { text: 'Cell 单元格', link: '/mobile/cell' },
            { text: 'Tag & Badge 标签徽标', link: '/mobile/tag' }
          ]
        },
        {
          title: '表单组件',
          items: [
            { text: 'Field 输入框', link: '/mobile/field' },
            { text: 'Search 搜索', link: '/mobile/search' },
            { text: 'Switch / Stepper / Rate', link: '/mobile/form-controls' },
            { text: 'Picker 选择器', link: '/mobile/picker' }
          ]
        },
        {
          title: '反馈与手势',
          items: [
            { text: 'Popup 弹出层', link: '/mobile/popup' },
            { text: 'Toast & Dialog 提示弹窗', link: '/mobile/toast' },
            { text: 'ActionSheet 动作面板', link: '/mobile/action-sheet' },
            { text: 'PullRefresh & List 下拉加载', link: '/mobile/pull-refresh' },
            { text: 'Swipe & SwipeCell 轮播滑动', link: '/mobile/swipe' }
          ]
        },
        {
          title: '导航与展示',
          items: [
            { text: 'NavBar & Tabbar 导航', link: '/mobile/nav-bar' },
            { text: 'Tabs & Collapse 标签折叠', link: '/mobile/tabs' },
            { text: 'Progress & CountDown 进度倒计时', link: '/mobile/progress' },
            { text: '电商与高级组件', link: '/mobile/commerce' },
            { text: 'Vant 对标扩展组件', link: '/mobile/vant-plus' },
            { text: '商业级扩展组件', link: '/mobile/commercial-plus' }
          ]
        }
      ]
    }
  },
  markdown: {
    config(md: any) {
      vuePreview.markdown(md)
    }
  },
  vite: {
    plugins: [vuePreview.vite()],
    resolve: {
      alias: [
        {
          find: /^w-design-mobile\/style\.css/,
          replacement: path.resolve(__dirname, '../../packages/design-mobile/dist/index.css')
        },
        {
          find: /^w-design-mobile$/,
          replacement: path.resolve(__dirname, '../../packages/design-mobile/es/index.js')
        }
      ]
    },
    optimizeDeps: {
      exclude: ['@vue/repl']
    },
    ssr: {
      noExternal: ['@vue/repl']
    }
  } as UserConfig,
  srcDir: './docs'
}
