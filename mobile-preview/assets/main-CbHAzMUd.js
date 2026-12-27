import {
  d as _,
  r as n,
  a as ee,
  c as le,
  b as f,
  o as r,
  e as a,
  w as o,
  f as m,
  u as l,
  W as te,
  g as N,
  F as U,
  h as ae,
  i as oe,
  s as x,
  j as ne,
  k as P,
  l as se,
  n as ue,
  t as G,
  m as ie,
  p as k,
  q as de,
  v as h,
  x as i,
  y as re,
  z as me,
  A as pe,
  B as ve,
  C as F,
  D as I,
  E as fe,
  G as ge,
  H as g,
  I as W,
  J as d,
  K as be,
  L as ye,
  M as Ve,
  N as $,
  O as xe,
  P as ke,
  Q as M,
  R as We,
  S as we,
  T as Ce,
  U as Se
} from './index-Dpkc4p99.js'
const Te = { class: 'mobile-stage' },
  Ue = { class: 'mobile-phone' },
  $e = { class: 'mobile-phone__body' },
  De = { style: { padding: '8px 12px 12px' } },
  Ae = { style: { padding: '16px' } },
  Le = {
    key: 2,
    style: { padding: '20px 16px', display: 'flex', 'flex-direction': 'column', gap: '12px' }
  },
  qe = _({
    __name: 'App',
    setup(Be) {
      const w = n(!1),
        D = n('#4827ec'),
        p = n(0),
        A = n(0),
        L = n(''),
        C = n(!1),
        c = n(72),
        v = n(!1),
        b = n(!1),
        y = n(!1),
        S = n(['sh']),
        u = ee({ name: 'Alice', phone: '13800138000', qty: 2, rate: 5 }),
        q = [
          { text: '上海', value: 'sh' },
          { text: '北京', value: 'bj' },
          { text: '杭州', value: 'hz' },
          { text: '深圳', value: 'sz' }
        ],
        z = le(() => {
          var s
          return ((s = q.find(e => e.value === S.value[0])) == null ? void 0 : s.text) ?? '上海'
        }),
        j = [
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
        ],
        E = [
          { name: '品牌紫 (#4827ec)', value: '#4827ec' },
          { name: '极客蓝 (#1677ff)', value: '#1677ff' },
          { name: '微信绿 (#07c160)', value: '#07c160' }
        ],
        V = n([1, 2, 3, 4]),
        T = n(!1),
        B = n(!1),
        H = s => x(`搜索：${s}`),
        J = () => {
          setTimeout(() => {
            ;(C.value = !1), W('已刷新')
          }, 500)
        },
        K = () => W(`已提交：${u.name}`),
        O = () => {
          setTimeout(() => {
            const s = V.value.length + 1
            for (let e = 0; e < 3; e++) V.value.push(s + e)
            ;(T.value = !1), V.value.length >= 10 && (B.value = !0)
          }, 400)
        },
        Q = s => {
          x(`点击了：${s.name}`)
        },
        X = s => {
          s.value && (D.value = s.value)
        },
        Y = () => {
          we({ title: '确认提示', message: '是否确认执行当前移动端操作？' })
            .then(() => W('已确认'))
            .catch(() => x('已取消'))
        }
      return (s, e) => (
        r(),
        f('div', Te, [
          a(
            l(We),
            { theme: w.value ? 'dark' : 'light', 'theme-overrides': { primaryColor: D.value } },
            {
              default: o(() => [
                m('div', Ue, [
                  a(l(te), {
                    title: 'W Design Mobile',
                    'left-text': '菜单',
                    'right-text': '主题',
                    fixed: !1,
                    onClickRight: e[0] || (e[0] = t => (y.value = !0))
                  }),
                  m('main', $e, [
                    p.value === 0
                      ? (r(),
                        f(
                          U,
                          { key: 0 },
                          [
                            a(l(ae), {
                              text: 'W Design Mobile 企业级移动端组件库，支持安全区、触控手势与 Liquid Glass。',
                              mode: 'closeable'
                            }),
                            a(
                              l(oe),
                              {
                                modelValue: L.value,
                                'onUpdate:modelValue': e[1] || (e[1] = t => (L.value = t)),
                                placeholder: '搜索移动端组件...',
                                'show-action': '',
                                onSearch: H
                              },
                              null,
                              8,
                              ['modelValue']
                            ),
                            m('div', De, [
                              a(
                                l(ne),
                                { autoplay: 3500, style: { 'border-radius': '12px' } },
                                {
                                  default: o(() => [
                                    (r(),
                                    f(
                                      U,
                                      null,
                                      P(j, (t, Z) =>
                                        a(
                                          l(se),
                                          { key: Z },
                                          {
                                            default: o(() => [
                                              m(
                                                'div',
                                                {
                                                  class: 'banner-card',
                                                  style: ue({ background: t.bg })
                                                },
                                                [
                                                  m('strong', null, G(t.title), 1),
                                                  m('span', null, G(t.desc), 1)
                                                ],
                                                4
                                              )
                                            ]),
                                            _: 2
                                          },
                                          1024
                                        )
                                      ),
                                      64
                                    ))
                                  ]),
                                  _: 1
                                }
                              )
                            ]),
                            a(
                              l(ie),
                              { 'column-num': 4, border: !1 },
                              {
                                default: o(() => [
                                  a(l(k), {
                                    icon: 'appstore',
                                    text: '基础组件',
                                    onClick: e[2] || (e[2] = t => (p.value = 1))
                                  }),
                                  a(l(k), {
                                    icon: 'edit',
                                    text: '表单录入',
                                    onClick: e[3] || (e[3] = t => (p.value = 1))
                                  }),
                                  a(l(k), {
                                    icon: 'bell',
                                    text: '反馈浮层',
                                    badge: 'New',
                                    onClick: e[4] || (e[4] = t => (b.value = !0))
                                  }),
                                  a(l(k), {
                                    icon: 'setting',
                                    text: '主题定制',
                                    onClick: e[5] || (e[5] = t => (y.value = !0))
                                  })
                                ]),
                                _: 1
                              }
                            ),
                            a(
                              l(de),
                              {
                                modelValue: C.value,
                                'onUpdate:modelValue': e[8] || (e[8] = t => (C.value = t)),
                                onRefresh: J
                              },
                              {
                                default: o(() => [
                                  a(
                                    l(h),
                                    {
                                      inset: '',
                                      title: '企业级特性',
                                      style: { 'margin-top': '8px' }
                                    },
                                    {
                                      default: o(() => [
                                        a(
                                          l(i),
                                          { title: '暗黑模式', center: '' },
                                          {
                                            value: o(() => [
                                              a(
                                                l(re),
                                                {
                                                  modelValue: w.value,
                                                  'onUpdate:modelValue':
                                                    e[6] || (e[6] = t => (w.value = t))
                                                },
                                                null,
                                                8,
                                                ['modelValue']
                                              )
                                            ]),
                                            _: 1
                                          }
                                        ),
                                        a(
                                          l(i),
                                          {
                                            title: '所在城市',
                                            value: z.value,
                                            'is-link': '',
                                            onClick: e[7] || (e[7] = t => (v.value = !0))
                                          },
                                          null,
                                          8,
                                          ['value']
                                        ),
                                        a(
                                          l(i),
                                          { title: '任务进度', center: '' },
                                          {
                                            value: o(() => [
                                              a(
                                                l(me),
                                                { percentage: c.value, style: { width: '120px' } },
                                                null,
                                                8,
                                                ['percentage']
                                              )
                                            ]),
                                            _: 1
                                          }
                                        ),
                                        a(
                                          l(i),
                                          { title: '活动倒计时', center: '' },
                                          { value: o(() => [a(l(pe), { time: 7200 * 1e3 })]), _: 1 }
                                        )
                                      ]),
                                      _: 1
                                    }
                                  )
                                ]),
                                _: 1
                              },
                              8,
                              ['modelValue']
                            )
                          ],
                          64
                        ))
                      : p.value === 1
                        ? (r(),
                          N(
                            l(ve),
                            {
                              key: 1,
                              modelValue: A.value,
                              'onUpdate:modelValue': e[15] || (e[15] = t => (A.value = t))
                            },
                            {
                              default: o(() => [
                                a(
                                  l(F),
                                  { name: 0, title: '表单录入' },
                                  {
                                    default: o(() => [
                                      a(
                                        l(h),
                                        { inset: '' },
                                        {
                                          default: o(() => [
                                            a(
                                              l(I),
                                              {
                                                modelValue: u.name,
                                                'onUpdate:modelValue':
                                                  e[9] || (e[9] = t => (u.name = t)),
                                                label: '联系人',
                                                placeholder: '请输入姓名',
                                                clearable: '',
                                                required: ''
                                              },
                                              null,
                                              8,
                                              ['modelValue']
                                            ),
                                            a(
                                              l(I),
                                              {
                                                modelValue: u.phone,
                                                'onUpdate:modelValue':
                                                  e[10] || (e[10] = t => (u.phone = t)),
                                                label: '手机号',
                                                type: 'tel',
                                                placeholder: '请输入手机号'
                                              },
                                              null,
                                              8,
                                              ['modelValue']
                                            ),
                                            a(
                                              l(i),
                                              { title: '购买数量', center: '' },
                                              {
                                                value: o(() => [
                                                  a(
                                                    l(fe),
                                                    {
                                                      modelValue: u.qty,
                                                      'onUpdate:modelValue':
                                                        e[11] || (e[11] = t => (u.qty = t)),
                                                      min: 1,
                                                      max: 20
                                                    },
                                                    null,
                                                    8,
                                                    ['modelValue']
                                                  )
                                                ]),
                                                _: 1
                                              }
                                            ),
                                            a(
                                              l(i),
                                              { title: '服务评分', center: '' },
                                              {
                                                value: o(() => [
                                                  a(
                                                    l(ge),
                                                    {
                                                      modelValue: u.rate,
                                                      'onUpdate:modelValue':
                                                        e[12] || (e[12] = t => (u.rate = t))
                                                    },
                                                    null,
                                                    8,
                                                    ['modelValue']
                                                  )
                                                ]),
                                                _: 1
                                              }
                                            )
                                          ]),
                                          _: 1
                                        }
                                      ),
                                      m('div', Ae, [
                                        a(
                                          l(g),
                                          { type: 'primary', round: '', block: '', onClick: K },
                                          {
                                            default: o(() => e[25] || (e[25] = [d('提交表单')])),
                                            _: 1,
                                            __: [25]
                                          }
                                        )
                                      ])
                                    ]),
                                    _: 1
                                  }
                                ),
                                a(
                                  l(F),
                                  { name: 1, title: '手势与列表' },
                                  {
                                    default: o(() => [
                                      a(
                                        l(be),
                                        { 'right-width': 76 },
                                        {
                                          right: o(() => [
                                            a(
                                              l(g),
                                              {
                                                type: 'danger',
                                                square: '',
                                                style: { width: '76px', height: '100%' },
                                                onClick: e[13] || (e[13] = t => l(x)('已删除'))
                                              },
                                              {
                                                default: o(() => e[26] || (e[26] = [d(' 删除 ')])),
                                                _: 1,
                                                __: [26]
                                              }
                                            )
                                          ]),
                                          default: o(() => [
                                            a(l(i), {
                                              title: '左滑操作单元格',
                                              label: '向左滑动可露出删除按钮',
                                              value: '试试看'
                                            })
                                          ]),
                                          _: 1
                                        }
                                      ),
                                      a(
                                        l(ye),
                                        {
                                          loading: T.value,
                                          'onUpdate:loading': e[14] || (e[14] = t => (T.value = t)),
                                          finished: B.value,
                                          onLoad: O
                                        },
                                        {
                                          default: o(() => [
                                            (r(!0),
                                            f(
                                              U,
                                              null,
                                              P(
                                                V.value,
                                                t => (
                                                  r(),
                                                  N(
                                                    l(i),
                                                    {
                                                      key: t,
                                                      title: `动态列表项 #${t}`,
                                                      'is-link': ''
                                                    },
                                                    null,
                                                    8,
                                                    ['title']
                                                  )
                                                )
                                              ),
                                              128
                                            ))
                                          ]),
                                          _: 1
                                        },
                                        8,
                                        ['loading', 'finished']
                                      )
                                    ]),
                                    _: 1
                                  }
                                )
                              ]),
                              _: 1
                            },
                            8,
                            ['modelValue']
                          ))
                        : (r(),
                          f('div', Le, [
                            a(
                              l(g),
                              {
                                type: 'primary',
                                round: '',
                                block: '',
                                onClick: e[16] || (e[16] = t => l(W)('操作成功'))
                              },
                              {
                                default: o(() => e[27] || (e[27] = [d(' 成功 Toast ')])),
                                _: 1,
                                __: [27]
                              }
                            ),
                            a(
                              l(g),
                              {
                                type: 'default',
                                round: '',
                                block: '',
                                onClick: e[17] || (e[17] = t => (b.value = !0))
                              },
                              {
                                default: o(() => e[28] || (e[28] = [d(' 打开 ActionSheet ')])),
                                _: 1,
                                __: [28]
                              }
                            ),
                            a(
                              l(g),
                              { type: 'warning', round: '', block: '', onClick: Y },
                              {
                                default: o(() => e[29] || (e[29] = [d('确认 Dialog')])),
                                _: 1,
                                __: [29]
                              }
                            )
                          ]))
                  ]),
                  a(
                    l(Ve),
                    {
                      modelValue: p.value,
                      'onUpdate:modelValue': e[18] || (e[18] = t => (p.value = t)),
                      fixed: !1
                    },
                    {
                      default: o(() => [
                        a(
                          l($),
                          { name: 0, icon: 'home' },
                          { default: o(() => e[30] || (e[30] = [d('首页')])), _: 1, __: [30] }
                        ),
                        a(
                          l($),
                          { name: 1, icon: 'appstore', badge: '12' },
                          { default: o(() => e[31] || (e[31] = [d('组件')])), _: 1, __: [31] }
                        ),
                        a(
                          l($),
                          { name: 2, icon: 'user', dot: '' },
                          { default: o(() => e[32] || (e[32] = [d('交互')])), _: 1, __: [32] }
                        )
                      ]),
                      _: 1
                    },
                    8,
                    ['modelValue']
                  )
                ]),
                a(
                  l(xe),
                  {
                    show: v.value,
                    'onUpdate:show': e[22] || (e[22] = t => (v.value = t)),
                    position: 'bottom',
                    round: ''
                  },
                  {
                    default: o(() => [
                      a(
                        l(ke),
                        {
                          modelValue: S.value,
                          'onUpdate:modelValue': e[19] || (e[19] = t => (S.value = t)),
                          title: '选择城市',
                          columns: q,
                          onConfirm: e[20] || (e[20] = t => (v.value = !1)),
                          onCancel: e[21] || (e[21] = t => (v.value = !1))
                        },
                        null,
                        8,
                        ['modelValue']
                      )
                    ]),
                    _: 1
                  },
                  8,
                  ['show']
                ),
                a(
                  l(M),
                  {
                    show: b.value,
                    'onUpdate:show': e[23] || (e[23] = t => (b.value = t)),
                    description: '移动端快捷操作',
                    actions: [
                      { name: '分享到微信' },
                      { name: '生成海报' },
                      { name: '取消关注', color: '#ff4d4f' }
                    ],
                    onSelect: Q
                  },
                  null,
                  8,
                  ['show']
                ),
                a(
                  l(M),
                  {
                    show: y.value,
                    'onUpdate:show': e[24] || (e[24] = t => (y.value = t)),
                    description: '切换品牌主题色',
                    actions: E,
                    onSelect: X
                  },
                  null,
                  8,
                  ['show']
                )
              ]),
              _: 1
            },
            8,
            ['theme', 'theme-overrides']
          )
        ])
      )
    }
  }),
  R = Ce(qe)
R.use(Se)
R.mount('#app')
