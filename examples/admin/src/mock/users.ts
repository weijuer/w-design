export interface TeamMember {
  key: string
  name: string
  avatar: string
  role: string
  status: 'online' | 'offline'
}

export const teamMembers: TeamMember[] = [
  {
    key: 'u1',
    name: '张小满',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhang',
    role: '超级管理员',
    status: 'online'
  },
  {
    key: 'u2',
    name: '李建国',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=li',
    role: '运营主管',
    status: 'online'
  },
  {
    key: 'u3',
    name: '王美丽',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=wang',
    role: '客服专员',
    status: 'online'
  },
  {
    key: 'u4',
    name: '赵四',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=zhao',
    role: '数据分析员',
    status: 'online'
  },
  {
    key: 'u5',
    name: '陈琪琪',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chen',
    role: '运营专员',
    status: 'offline'
  },
  {
    key: 'u6',
    name: '刘老板',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=liu',
    role: 'CEO',
    status: 'online'
  }
]

export interface MemberRow {
  key: string
  name: string
  avatar: string
  email: string
  role: string
  department: string
  status: 'active' | 'inactive'
  createdAt: string
  lastLogin: string
}

export const memberList: MemberRow[] = [
  {
    key: 'u1',
    name: '张小满',
    avatar: '',
    email: 'zhangxm@wdesign.com',
    role: '超级管理员',
    department: '技术部',
    status: 'active',
    createdAt: '2023-01-15',
    lastLogin: '2024-12-10 11:23'
  },
  {
    key: 'u2',
    name: '李建国',
    avatar: '',
    email: 'lijg@wdesign.com',
    role: '运营主管',
    department: '运营部',
    status: 'active',
    createdAt: '2023-03-08',
    lastLogin: '2024-12-10 10:45'
  },
  {
    key: 'u3',
    name: '王美丽',
    avatar: '',
    email: 'wangml@wdesign.com',
    role: '客服专员',
    department: '客服部',
    status: 'active',
    createdAt: '2023-06-20',
    lastLogin: '2024-12-09 17:30'
  },
  {
    key: 'u4',
    name: '赵四',
    avatar: '',
    email: 'zhaosi@wdesign.com',
    role: '数据分析员',
    department: '数据部',
    status: 'active',
    createdAt: '2023-09-12',
    lastLogin: '2024-12-10 09:15'
  },
  {
    key: 'u5',
    name: '陈琪琪',
    avatar: '',
    email: 'chenqq@wdesign.com',
    role: '运营专员',
    department: '运营部',
    status: 'inactive',
    createdAt: '2024-01-05',
    lastLogin: '2024-11-28 14:02'
  },
  {
    key: 'u6',
    name: '刘老板',
    avatar: '',
    email: 'liulb@wdesign.com',
    role: 'CEO',
    department: '董事会',
    status: 'active',
    createdAt: '2022-12-01',
    lastLogin: '2024-12-10 08:30'
  }
]

export const roleOptions = [
  { label: '全部角色', value: 'all' },
  { label: '超级管理员', value: 'super' },
  { label: '运营管理员', value: 'ops' },
  { label: '客服专员', value: 'service' },
  { label: '数据分析员', value: 'analyst' }
]

export const roleList = [
  {
    id: 1,
    name: '超级管理员',
    code: 'super_admin',
    permissions: ['全部权限'],
    memberCount: 2,
    status: 'enabled'
  },
  {
    id: 2,
    name: '运营管理员',
    code: 'ops_admin',
    permissions: ['用户管理', '订单管理', '商品管理'],
    memberCount: 8,
    status: 'enabled'
  },
  {
    id: 3,
    name: '客服专员',
    code: 'service',
    permissions: ['订单管理', '消息通知'],
    memberCount: 15,
    status: 'enabled'
  },
  {
    id: 4,
    name: '数据分析员',
    code: 'analyst',
    permissions: ['数据分析', '控制台'],
    memberCount: 6,
    status: 'enabled'
  },
  {
    id: 5,
    name: '访客',
    code: 'guest',
    permissions: ['控制台'],
    memberCount: 1,
    status: 'disabled'
  }
]

export interface PermItem {
  key: string
  code: string
  name: string
  type: 'func' | 'data'
}

export interface PermGroup {
  key: string
  label: string
  icon: string
  selected: string[]
  items: PermItem[]
}

export const permGroups: PermGroup[] = [
  {
    key: 'user',
    label: '用户与权限',
    icon: '👥',
    selected: ['u.view', 'u.edit'],
    items: [
      { key: 'u.view', code: 'u.view', name: '查看成员', type: 'func' },
      { key: 'u.create', code: 'u.create', name: '新增成员', type: 'func' },
      { key: 'u.edit', code: 'u.edit', name: '编辑成员', type: 'func' },
      { key: 'u.delete', code: 'u.delete', name: '删除成员', type: 'func' },
      { key: 'r.view', code: 'r.view', name: '查看角色', type: 'func' },
      { key: 'r.edit', code: 'r.edit', name: '管理角色', type: 'func' }
    ]
  },
  {
    key: 'order',
    label: '订单管理',
    icon: '📦',
    selected: ['o.view', 'o.ship'],
    items: [
      { key: 'o.view', code: 'o.view', name: '查看订单', type: 'data' },
      { key: 'o.edit', code: 'o.edit', name: '编辑订单', type: 'func' },
      { key: 'o.ship', code: 'o.ship', name: '发货', type: 'func' },
      { key: 'o.refund', code: 'o.refund', name: '处理退款', type: 'func' },
      { key: 'o.export', code: 'o.export', name: '导出订单', type: 'data' }
    ]
  },
  {
    key: 'product',
    label: '商品中心',
    icon: '🛍️',
    selected: ['p.view'],
    items: [
      { key: 'p.view', code: 'p.view', name: '查看商品', type: 'data' },
      { key: 'p.create', code: 'p.create', name: '新增商品', type: 'func' },
      { key: 'p.edit', code: 'p.edit', name: '编辑商品', type: 'func' },
      { key: 'p.delete', code: 'p.delete', name: '删除商品', type: 'func' },
      { key: 'p.category', code: 'p.category', name: '分类管理', type: 'func' },
      { key: 'p.brand', code: 'p.brand', name: '品牌管理', type: 'func' }
    ]
  },
  {
    key: 'system',
    label: '系统管理',
    icon: '⚙️',
    selected: [],
    items: [
      { key: 's.settings', code: 's.settings', name: '基础设置', type: 'func' },
      { key: 's.dict', code: 's.dict', name: '数据字典', type: 'func' },
      { key: 's.job', code: 's.job', name: '定时任务', type: 'func' },
      { key: 's.log', code: 's.log', name: '系统日志', type: 'data' },
      { key: 's.backup', code: 's.backup', name: '数据备份', type: 'func' }
    ]
  }
]
