export interface MessageItem {
  id: number
  type: 'system' | 'order' | 'user' | 'security'
  title: string
  content: string
  sender: string
  time: string
  icon: string
  iconBg: string
  read: boolean
}

export const messageCats = [
  { key: 'all', label: '全部', icon: 'mail', unread: 4 },
  { key: 'system', label: '系统通知', icon: 'setting', unread: 1 },
  { key: 'order', label: '订单消息', icon: 'shopping-cart', unread: 2 },
  { key: 'user', label: '用户消息', icon: 'user', unread: 1 },
  { key: 'security', label: '安全预警', icon: 'shield', unread: 1 }
]

export const messages: MessageItem[] = [
  {
    id: 1,
    type: 'security',
    title: '异地登录提醒',
    content: '检测到账号于 10:23 在上海市新设备登录，如非本人操作请立即修改密码。',
    sender: '系统安全',
    time: '10分钟前',
    icon: 'shield',
    iconBg: 'bg-amber-500',
    read: false
  },
  {
    id: 2,
    type: 'order',
    title: '新订单待处理',
    content: '您有 5 笔新订单待发货，其中 2 笔已超过 24 小时，请尽快处理。',
    sender: '订单系统',
    time: '30分钟前',
    icon: 'shopping-cart',
    iconBg: 'bg-blue-500',
    read: false
  },
  {
    id: 3,
    type: 'system',
    title: '系统升级通知',
    content: '管理后台将于 2024-12-15 02:00 - 04:00 进行版本升级，期间将暂停服务。',
    sender: '运维中心',
    time: '1小时前',
    icon: 'setting',
    iconBg: 'bg-gray-500',
    read: false
  },
  {
    id: 4,
    type: 'user',
    title: '新成员加入',
    content: '王小明 刚刚加入了团队，分配到"客服"角色。',
    sender: '人事系统',
    time: '2小时前',
    icon: 'user',
    iconBg: 'bg-emerald-500',
    read: false
  },
  {
    id: 5,
    type: 'order',
    title: '退款申请',
    content: '订单 ORD-20241210-0001 收到买家退款申请，原因：商品与描述不符。',
    sender: '售后系统',
    time: '3小时前',
    icon: 'shopping-cart',
    iconBg: 'bg-blue-500',
    read: true
  },
  {
    id: 6,
    type: 'system',
    title: '数据备份完成',
    content: '每日自动备份已完成，本次备份大小 2.3GB。',
    sender: '运维中心',
    time: '今天 03:00',
    icon: 'setting',
    iconBg: 'bg-gray-500',
    read: true
  },
  {
    id: 7,
    type: 'security',
    title: '密码过期提醒',
    content: '您的密码已使用超过 90 天，建议尽快更换。',
    sender: '系统安全',
    time: '昨天',
    icon: 'shield',
    iconBg: 'bg-amber-500',
    read: true
  }
]

export interface KpiItem {
  title: string
  value: number
  precision: number
  prefix: string
  suffix: string
  trend: number
  trendType: 'success' | 'danger' | 'warning' | 'info'
  progress: number
  barBg: string
  icon: string
  iconBg: string
}

export const dashboardKpi: KpiItem[] = [
  {
    title: '今日活跃用户',
    value: 18420,
    precision: 0,
    prefix: '',
    suffix: '人',
    trend: 12.5,
    trendType: 'success',
    progress: 82,
    barBg: 'bg-blue-500',
    icon: 'users',
    iconBg: 'bg-blue-500'
  },
  {
    title: '今日成交额',
    value: 284500,
    precision: 2,
    prefix: '¥',
    suffix: '',
    trend: 8.3,
    trendType: 'success',
    progress: 75,
    barBg: 'bg-emerald-500',
    icon: 'currency-dollar',
    iconBg: 'bg-emerald-500'
  },
  {
    title: '新增订单',
    value: 1562,
    precision: 0,
    prefix: '',
    suffix: '单',
    trend: -3.2,
    trendType: 'danger',
    progress: 62,
    barBg: 'bg-amber-500',
    icon: 'shopping-cart',
    iconBg: 'bg-amber-500'
  },
  {
    title: '退款率',
    value: 1.8,
    precision: 1,
    prefix: '',
    suffix: '%',
    trend: -0.4,
    trendType: 'success',
    progress: 18,
    barBg: 'bg-rose-500',
    icon: 'refresh',
    iconBg: 'bg-rose-500'
  }
]

export interface ActivityItem {
  id: number
  time: string
  type: 'order' | 'user' | 'money' | 'msg' | 'chart'
  content: string
}

export const activityList: ActivityItem[] = [
  { id: 1, time: '10:30', type: 'order', content: '订单 ORD-20241210-0001 已发货' },
  { id: 2, time: '09:45', type: 'user', content: '新用户 张三 完成注册' },
  { id: 3, time: '09:12', type: 'money', content: '库存预警：iPhone 15 Pro 仅剩 15 件' },
  { id: 4, time: '08:30', type: 'msg', content: '每日数据统计任务执行完成' },
  { id: 5, time: '03:00', type: 'order', content: '系统自动备份完成，大小 2.3GB' },
  { id: 6, time: '昨天', type: 'chart', content: '管理员 张小满 更新了商品价格' }
]

export interface HeroItem {
  text: string
  icon: string
  primary: boolean
}

export const heroItems: HeroItem[] = [
  { text: '新建订单', icon: 'plus', primary: true },
  { text: '导入数据', icon: 'upload', primary: false },
  { text: '导出报表', icon: 'download', primary: false }
]

export interface DictMeta {
  id: string
  code: string
  name: string
  count: number
}

export const dictList: DictMeta[] = [
  { id: 'order_status', code: 'order_status', name: '订单状态', count: 8 },
  { id: 'pay_method', code: 'pay_method', name: '支付方式', count: 5 },
  { id: 'user_type', code: 'user_type', name: '用户类型', count: 4 },
  { id: 'product_category', code: 'product_category', name: '商品分类', count: 12 },
  { id: 'refund_reason', code: 'refund_reason', name: '退款原因', count: 10 },
  { id: 'log_level', code: 'log_level', name: '日志级别', count: 4 },
  { id: 'yes_no', code: 'yes_no', name: '是否', count: 2 }
]

export const dictItemData: Record<
  string,
  Array<{ code: string; label: string; sort: number; color: string; status: boolean }>
> = {
  order_status: [
    { code: 'pending', label: '待付款', sort: 1, color: '#f59e0b', status: true },
    { code: 'paid', label: '已付款', sort: 2, color: '#3b82f6', status: true },
    { code: 'shipped', label: '已发货', sort: 3, color: '#8b5cf6', status: true },
    { code: 'completed', label: '已完成', sort: 4, color: '#10b981', status: true },
    { code: 'cancelled', label: '已取消', sort: 5, color: '#6b7280', status: true },
    { code: 'refunding', label: '退款中', sort: 6, color: '#ef4444', status: true },
    { code: 'refunded', label: '已退款', sort: 7, color: '#06b6d4', status: true },
    { code: 'closed', label: '已关闭', sort: 8, color: '#374151', status: false }
  ],
  pay_method: [
    { code: 'wechat', label: '微信支付', sort: 1, color: '#10b981', status: true },
    { code: 'alipay', label: '支付宝', sort: 2, color: '#3b82f6', status: true },
    { code: 'unionpay', label: '银联', sort: 3, color: '#ef4444', status: true },
    { code: 'apple', label: 'Apple Pay', sort: 4, color: '#000000', status: true },
    { code: 'balance', label: '余额支付', sort: 5, color: '#8b5cf6', status: false }
  ]
}

export const jobList = [
  {
    name: '每日数据统计',
    className: 'com.admin.job.DailyStatsJob',
    cron: '0 0 2 * * ?',
    nextRun: '明天 02:00:00',
    lastRun: '今天 02:00:15',
    lastCost: '3.2s',
    status: 'running'
  },
  {
    name: '订单超时关闭',
    className: 'com.admin.job.OrderTimeoutJob',
    cron: '0 */30 * * * ?',
    nextRun: '15分钟后',
    lastRun: '10:15:02',
    lastCost: '0.8s',
    status: 'running'
  },
  {
    name: '库存同步',
    className: 'com.admin.job.InventorySyncJob',
    cron: '0 0 */1 * * ?',
    nextRun: '14:00:00',
    lastRun: '13:00:00',
    lastCost: '12.5s',
    status: 'running'
  },
  {
    name: '数据备份',
    className: 'com.admin.job.BackupJob',
    cron: '0 0 3 ? * MON',
    nextRun: '下周一 03:00',
    lastRun: '上周一 03:00',
    lastCost: '45.1s',
    status: 'stopped'
  },
  {
    name: '邮件推送',
    className: 'com.admin.job.EmailPushJob',
    cron: '0 0 9 * * ?',
    nextRun: '明天 09:00',
    lastRun: '今天 09:00',
    lastCost: '2.1s',
    status: 'running'
  },
  {
    name: '清理日志',
    className: 'com.admin.job.LogCleanupJob',
    cron: '0 0 4 1 * ?',
    nextRun: '下月 1 日',
    lastRun: '12月 1 日',
    lastCost: '8.7s',
    status: 'error'
  }
]

export interface LogItem {
  time: string
  module: string
  level: 'info' | 'warn' | 'error' | 'debug'
  message: string
  operator: string
  ip: string
  result: '成功' | '失败'
}

export const logList: LogItem[] = [
  {
    time: '2024-12-10 11:23:45',
    module: '认证',
    level: 'info',
    message: '用户登录系统',
    operator: 'admin',
    ip: '192.168.1.100',
    result: '成功'
  },
  {
    time: '2024-12-10 11:18:22',
    module: '用户管理',
    level: 'info',
    message: '新增成员 "李雷"',
    operator: 'zhangsan',
    ip: '192.168.1.108',
    result: '成功'
  },
  {
    time: '2024-12-10 10:45:12',
    module: '订单管理',
    level: 'info',
    message: '修改订单 ORD-20241210-0002 状态',
    operator: 'admin',
    ip: '192.168.1.100',
    result: '成功'
  },
  {
    time: '2024-12-10 10:22:33',
    module: '数据导出',
    level: 'info',
    message: '导出 12-10 订单数据',
    operator: 'lisi',
    ip: '192.168.1.115',
    result: '成功'
  },
  {
    time: '2024-12-10 09:55:08',
    module: '商品管理',
    level: 'warn',
    message: '删除商品 "iPhone 14 Pro 64G"',
    operator: 'admin',
    ip: '192.168.1.100',
    result: '成功'
  },
  {
    time: '2024-12-10 09:32:19',
    module: '系统',
    level: 'error',
    message: '数据备份任务执行失败 - 磁盘空间不足',
    operator: 'wangwu',
    ip: '192.168.1.120',
    result: '失败'
  },
  {
    time: '2024-12-10 08:15:44',
    module: '认证',
    level: 'info',
    message: '用户登录系统',
    operator: 'zhangsan',
    ip: '114.242.55.88',
    result: '成功'
  },
  {
    time: '2024-12-10 03:00:12',
    module: '系统',
    level: 'error',
    message: 'Redis 连接超时自动重连',
    operator: 'system',
    ip: '127.0.0.1',
    result: '失败'
  }
]
