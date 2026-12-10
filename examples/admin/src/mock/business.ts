export interface OrderRow {
  orderNo: string
  customer: { name: string; sub: string }
  product: string
  amount: number
  status: '待付款' | '已付款' | '已发货' | '已完成' | '已取消' | '退款中'
  payment: string
  createdAt: string
}

export const orderList: OrderRow[] = [
  {
    orderNo: 'ORD-20241210-0001',
    customer: { name: '张小明', sub: 'VIP 会员 · 138****1234' },
    product: 'iPhone 15 Pro Max 256G 原色钛金属',
    amount: 9999.0,
    status: '已发货',
    payment: '微信支付',
    createdAt: '2024-12-10 10:23'
  },
  {
    orderNo: 'ORD-20241210-0002',
    customer: { name: '李雪飞', sub: '普通用户 · 139****5678' },
    product: 'Uniqlo 秋冬羊毛圆领毛衣 M 码',
    amount: 399.0,
    status: '已付款',
    payment: '支付宝',
    createdAt: '2024-12-10 09:15'
  },
  {
    orderNo: 'ORD-20241209-0035',
    customer: { name: '王大山', sub: '银卡会员 · 137****9012' },
    product: 'Nike Air Jordan 1 Retro High OG',
    amount: 1399.0,
    status: '已完成',
    payment: '银联',
    createdAt: '2024-12-09 18:45'
  },
  {
    orderNo: 'ORD-20241209-0028',
    customer: { name: '陈思琪', sub: 'VIP 会员 · 136****3456' },
    product: 'Lancôme 兰蔻菁纯面霜 50ml',
    amount: 1980.0,
    status: '待付款',
    payment: '-',
    createdAt: '2024-12-09 14:22'
  },
  {
    orderNo: 'ORD-20241208-0012',
    customer: { name: '赵子龙', sub: '普通用户 · 135****7890' },
    product: '小米空气净化器 4 Pro',
    amount: 1299.0,
    status: '已完成',
    payment: '微信支付',
    createdAt: '2024-12-08 11:08'
  },
  {
    orderNo: 'ORD-20241207-0056',
    customer: { name: '周建民', sub: '金卡会员 · 134****2345' },
    product: '华为 MateBook X Pro 2024款',
    amount: 12999.0,
    status: '退款中',
    payment: '支付宝',
    createdAt: '2024-12-07 20:15'
  }
]

export interface RefundRow {
  orderNo: string
  customer: string
  amount: number
  reason: string
  status: '待处理' | '处理中' | '已完成' | '已拒绝'
  applyTime: string
}

export const refundList: RefundRow[] = [
  {
    orderNo: 'ORD-20241210-0001',
    customer: '张小明',
    amount: 299.0,
    reason: '商品与描述不符，要求全额退款',
    status: '待处理',
    applyTime: '2024-12-10 09:23:15'
  },
  {
    orderNo: 'ORD-20241210-0002',
    customer: '李雪飞',
    amount: 59.9,
    reason: '不喜欢/不想要',
    status: '处理中',
    applyTime: '2024-12-10 10:12:48'
  },
  {
    orderNo: 'ORD-20241209-0035',
    customer: '王大山',
    amount: 1280.0,
    reason: '收到商品已损坏',
    status: '处理中',
    applyTime: '2024-12-09 18:45:01'
  },
  {
    orderNo: 'ORD-20241209-0028',
    customer: '陈思琪',
    amount: 899.0,
    reason: '发错货',
    status: '已完成',
    applyTime: '2024-12-09 14:22:33'
  },
  {
    orderNo: 'ORD-20241208-0012',
    customer: '赵子龙',
    amount: 159.0,
    reason: '七天无理由',
    status: '已完成',
    applyTime: '2024-12-08 11:08:57'
  },
  {
    orderNo: 'ORD-20241207-0056',
    customer: '周建民',
    amount: 450.0,
    reason: '怀疑是假货',
    status: '已拒绝',
    applyTime: '2024-12-07 20:15:22'
  }
]

export interface CategoryNode {
  id: number
  name: string
  icon: string
  desc?: string
  count: number
  bg?: string
  expanded?: boolean
  children?: CategoryNode[]
}

export const categoryTree: CategoryNode[] = [
  {
    id: 1,
    name: '电子产品',
    icon: '💻',
    desc: '数码、手机、电脑等科技产品',
    count: 342,
    bg: 'bg-blue-100 text-blue-600',
    expanded: true,
    children: [
      { id: 11, name: '手机', icon: '📱', desc: '智能手机、配件', count: 128 },
      { id: 12, name: '电脑', icon: '💻', desc: '笔记本、台式机、平板', count: 86 },
      { id: 13, name: '耳机', icon: '🎧', desc: '蓝牙耳机、头戴式', count: 64 },
      { id: 14, name: '配件', icon: '🔌', desc: '充电器、线材、支架', count: 64 }
    ]
  },
  {
    id: 2,
    name: '服装鞋帽',
    icon: '👕',
    desc: '男女服装、鞋袜、配饰',
    count: 521,
    bg: 'bg-emerald-100 text-emerald-600',
    expanded: false,
    children: [
      { id: 21, name: '男装', icon: '👔', count: 200 },
      { id: 22, name: '女装', icon: '👗', count: 260 },
      { id: 23, name: '鞋靴', icon: '👟', count: 61 }
    ]
  },
  {
    id: 3,
    name: '家居日用',
    icon: '🏠',
    desc: '家具、家纺、厨具等',
    count: 287,
    bg: 'bg-amber-100 text-amber-600',
    expanded: false,
    children: [
      { id: 31, name: '家具', icon: '🛋️', count: 89 },
      { id: 32, name: '家纺', icon: '🛏️', count: 142 },
      { id: 33, name: '厨具', icon: '🍳', count: 56 }
    ]
  },
  {
    id: 4,
    name: '美妆个护',
    icon: '💄',
    desc: '护肤、彩妆、洗护用品',
    count: 168,
    bg: 'bg-pink-100 text-pink-600',
    expanded: false
  },
  {
    id: 5,
    name: '食品饮料',
    icon: '🍱',
    desc: '零食、酒水、生鲜',
    count: 395,
    bg: 'bg-orange-100 text-orange-600',
    expanded: false
  }
]

export interface CategoryStat {
  label: string
  value: number
  icon: string
  bg: string
  percent: number
}

export const categoryStats: CategoryStat[] = [
  { label: '电子产品', value: 342, icon: '💻', bg: 'bg-blue-500', percent: 85 },
  { label: '服装鞋帽', value: 521, icon: '👕', bg: 'bg-emerald-500', percent: 65 },
  { label: '家居日用', value: 287, icon: '🏠', bg: 'bg-amber-500', percent: 45 },
  { label: '美妆个护', value: 168, icon: '💄', bg: 'bg-pink-500', percent: 35 },
  { label: '食品饮料', value: 395, icon: '🍱', bg: 'bg-orange-500', percent: 55 }
]

export interface BrandRow {
  id: number
  name: string
  logo: string
  desc: string
  products: number
  sales: number
  hot?: boolean
  bg: string
  status: 'active' | 'stopped'
}

export const brandList: BrandRow[] = [
  {
    id: 1,
    name: 'Apple',
    logo: '🍎',
    desc: '全球领先的科技公司，iPhone 系列销量冠军',
    products: 24,
    sales: 12800000,
    hot: true,
    bg: 'bg-sky-100 text-sky-600',
    status: 'active'
  },
  {
    id: 2,
    name: 'Xiaomi',
    logo: '📱',
    desc: '性价比智能手机领先品牌',
    products: 56,
    sales: 8500000,
    hot: true,
    bg: 'bg-emerald-100 text-emerald-600',
    status: 'active'
  },
  {
    id: 3,
    name: 'Huawei',
    logo: '💚',
    desc: '通信设备与消费电子巨头',
    products: 38,
    sales: 6200000,
    bg: 'bg-rose-100 text-rose-600',
    status: 'active'
  },
  {
    id: 4,
    name: 'Uniqlo',
    logo: '👕',
    desc: '日本快时尚品牌，基础款首选',
    products: 120,
    sales: 4800000,
    bg: 'bg-amber-100 text-amber-600',
    status: 'active'
  },
  {
    id: 5,
    name: 'Nike',
    logo: '🏃',
    desc: '全球运动品牌领导者',
    products: 88,
    sales: 7200000,
    hot: true,
    bg: 'bg-violet-100 text-violet-600',
    status: 'active'
  },
  {
    id: 6,
    name: 'Samsung',
    logo: '📺',
    desc: '韩国消费电子和家电品牌',
    products: 42,
    sales: 5100000,
    bg: 'bg-slate-100 text-slate-600',
    status: 'active'
  },
  {
    id: 7,
    name: 'Sony',
    logo: '🎮',
    desc: '日本影音娱乐品牌',
    products: 18,
    sales: 2300000,
    bg: 'bg-red-100 text-red-600',
    status: 'stopped'
  },
  {
    id: 8,
    name: 'Lancôme',
    logo: '💋',
    desc: '法国高端护肤彩妆品牌',
    products: 34,
    sales: 3600000,
    bg: 'bg-pink-100 text-pink-600',
    status: 'active'
  }
]

export interface ProductRow {
  id: number
  name: string
  image: string
  sku: string
  category: string
  price: number
  stock: number
  sales: number
  rating: number
  status: '在售' | '缺货' | '下架'
  tags: string[]
}

export const productList: ProductRow[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max 256G',
    image: '🍎',
    sku: 'SKU-APL-15PM-256',
    category: '电子产品',
    price: 9999,
    stock: 120,
    sales: 3420,
    rating: 4.9,
    status: '在售',
    tags: ['热销', '新品']
  },
  {
    id: 2,
    name: 'Uniqlo 羊毛毛衣 M码',
    image: '👕',
    sku: 'SKU-UNI-WOL-M',
    category: '服装鞋帽',
    price: 399,
    stock: 580,
    sales: 1240,
    rating: 4.7,
    status: '在售',
    tags: ['秋冬']
  },
  {
    id: 3,
    name: 'Nike Air Jordan 1',
    image: '👟',
    sku: 'SKU-NIKE-AJ1-01',
    category: '服装鞋帽',
    price: 1399,
    stock: 35,
    sales: 890,
    rating: 4.8,
    status: '缺货',
    tags: ['限量', '缺货']
  },
  {
    id: 4,
    name: '小米空气净化器 4 Pro',
    image: '🌀',
    sku: 'SKU-MI-AP-4P',
    category: '电子产品',
    price: 1299,
    stock: 200,
    sales: 560,
    rating: 4.6,
    status: '在售',
    tags: []
  },
  {
    id: 5,
    name: 'Lancôme 菁纯面霜 50ml',
    image: '💋',
    sku: 'SKU-LAN-RC-50',
    category: '美妆个护',
    price: 1980,
    stock: 80,
    sales: 320,
    rating: 4.9,
    status: '在售',
    tags: ['高端']
  },
  {
    id: 6,
    name: '华为 MateBook X Pro',
    image: '💻',
    sku: 'SKU-HW-MBX-24',
    category: '电子产品',
    price: 12999,
    stock: 15,
    sales: 180,
    rating: 4.8,
    status: '缺货',
    tags: ['缺货']
  },
  {
    id: 7,
    name: 'MUJI 羽绒被 1.8m',
    image: '🛏️',
    sku: 'SKU-MJI-DW-18',
    category: '家居日用',
    price: 899,
    stock: 300,
    sales: 720,
    rating: 4.5,
    status: '在售',
    tags: []
  },
  {
    id: 8,
    name: '三只松鼠坚果礼盒',
    image: '🥜',
    sku: 'SKU-3S-NT-GF',
    category: '食品饮料',
    price: 168,
    stock: 1200,
    sales: 4500,
    rating: 4.6,
    status: '在售',
    tags: ['年货']
  }
]
