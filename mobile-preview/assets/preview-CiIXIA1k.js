import {
  d as h,
  r as d,
  c,
  V as ee,
  X as le,
  g as U,
  o as p,
  w as s,
  f as n,
  e as t,
  u as l,
  W as te,
  b as v,
  H as u,
  J as o,
  I as W,
  v as V,
  x as m,
  Y as x,
  Z as T,
  F as b,
  i as R,
  D as se,
  y as ae,
  E as oe,
  G as ie,
  P as ne,
  O as ue,
  Q as re,
  j as de,
  k as me,
  l as pe,
  n as ve,
  t as B,
  K as fe,
  s as P,
  _ as ye,
  $ as ge,
  a0 as be,
  a1 as we,
  a2 as ke,
  a3 as _e,
  h as We,
  B as Ve,
  C as j,
  z as xe,
  A as Ce,
  a4 as Se,
  a5 as O,
  M as ze,
  N as D,
  R as Ue,
  S as Te,
  T as Be,
  U as Pe
} from './index-nxMg-74d.js'
const De = { class: 'sim-screen' },
  Ie = { class: 'sim-body' },
  Le = { key: 0, class: 'sim-block' },
  $e = { class: 'sim-row' },
  Ae = { class: 'sim-row' },
  Ge = { class: 'sim-glass-stage' },
  qe = { key: 2, class: 'sim-block' },
  Ne = { class: 'sim-row' },
  Me = { class: 'sim-row' },
  Fe = { class: 'sim-block' },
  Ke = { style: { padding: '12px' } },
  Ee = { style: { 'font-size': '12px', opacity: '0.7' } },
  Re = { style: { 'margin-top': '12px' } },
  je = { style: { padding: '16px', display: 'flex', 'flex-direction': 'column', gap: '8px' } },
  Oe = h({
    __name: 'PreviewApp',
    setup(C) {
      const r = d('index'),
        w = d(!1),
        k = d('#4827ec'),
        f = d(''),
        I = d('Alice'),
        L = d(!0),
        $ = d(2),
        A = d(4),
        G = d(['sh']),
        S = d(!1),
        z = d(!1),
        _ = d(!1),
        q = d(0),
        N = d('1'),
        M = d(0),
        y = d('12'),
        g = d(!1),
        J = c(
          () =>
            ({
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
              commerce: '电商与高级组件'
            })[r.value] || 'W Design Mobile'
        ),
        F = i => {
          typeof i.section == 'string' && (r.value = i.section),
            typeof i.dark == 'boolean' && (w.value = i.dark),
            typeof i.primaryColor == 'string' && i.primaryColor && (k.value = i.primaryColor)
        },
        K = i => {
          i.data && i.data.type === 'w-mobile-sim-sync' && F(i.data)
        },
        Q = i => {
          y.value.length < 6 && (y.value += i)
        },
        X = () => {
          y.value = y.value.slice(0, -1)
        },
        Y = () => {
          Te({ title: '操作确认', message: '该确认弹窗完全隔离在手机模拟器的 iframe 内。' })
            .then(() => W('已确认'))
            .catch(() => P('已取消'))
        },
        Z = i => {
          P(i.name), (_.value = !1)
        }
      return (
        ee(() => {
          const i = new URLSearchParams(window.location.search)
          F({
            section: i.get('section') || void 0,
            dark: i.get('dark') === '1',
            primaryColor: i.get('primary') || void 0
          }),
            window.addEventListener('message', K)
        }),
        le(() => {
          window.removeEventListener('message', K)
        }),
        (i, e) => (
          p(),
          U(
            l(Ue),
            {
              theme: w.value ? 'dark' : 'light',
              'theme-overrides': { primaryColor: k.value },
              class: 'sim-provider'
            },
            {
              default: s(() => [
                n('div', De, [
                  t(l(te), { title: J.value, 'left-arrow': '', fixed: !1 }, null, 8, ['title']),
                  n('div', Ie, [
                    r.value === 'button'
                      ? (p(),
                        v('div', Le, [
                          e[33] ||
                            (e[33] = n(
                              'div',
                              { class: 'sim-label' },
                              '按钮类型与 Liquid Glass',
                              -1
                            )),
                          n('div', $e, [
                            t(
                              l(u),
                              { type: 'primary', size: 'small' },
                              { default: s(() => e[23] || (e[23] = [o('主要')])), _: 1, __: [23] }
                            ),
                            t(
                              l(u),
                              { type: 'success', size: 'small' },
                              { default: s(() => e[24] || (e[24] = [o('成功')])), _: 1, __: [24] }
                            ),
                            t(
                              l(u),
                              { type: 'warning', size: 'small' },
                              { default: s(() => e[25] || (e[25] = [o('警告')])), _: 1, __: [25] }
                            ),
                            t(
                              l(u),
                              { type: 'danger', size: 'small' },
                              { default: s(() => e[26] || (e[26] = [o('危险')])), _: 1, __: [26] }
                            )
                          ]),
                          n('div', Ae, [
                            t(
                              l(u),
                              { type: 'primary', plain: '', hairline: '', size: 'small' },
                              { default: s(() => e[27] || (e[27] = [o('细边框')])), _: 1, __: [27] }
                            ),
                            t(
                              l(u),
                              { type: 'primary', round: '', size: 'small' },
                              { default: s(() => e[28] || (e[28] = [o('圆角')])), _: 1, __: [28] }
                            ),
                            t(
                              l(u),
                              { type: 'primary', icon: 'cart', size: 'small' },
                              { default: s(() => e[29] || (e[29] = [o('图标')])), _: 1, __: [29] }
                            )
                          ]),
                          n('div', Ge, [
                            t(
                              l(u),
                              { glass: '', round: '', size: 'small' },
                              {
                                default: s(() => e[30] || (e[30] = [o('Liquid Glass')])),
                                _: 1,
                                __: [30]
                              }
                            ),
                            t(
                              l(u),
                              { glass: '', icon: 'heart', size: 'small' },
                              { default: s(() => e[31] || (e[31] = [o('收藏')])), _: 1, __: [31] }
                            )
                          ]),
                          t(
                            l(u),
                            {
                              type: 'primary',
                              block: '',
                              round: '',
                              onClick: e[0] || (e[0] = a => l(W)('点击主按钮'))
                            },
                            {
                              default: s(() => e[32] || (e[32] = [o('通栏主按钮')])),
                              _: 1,
                              __: [32]
                            }
                          )
                        ]))
                      : r.value === 'cell'
                        ? (p(),
                          U(
                            l(V),
                            { key: 1, inset: '', title: '卡片式分组' },
                            {
                              default: s(() => [
                                t(l(m), { title: '单元格', value: '内容' }),
                                t(l(m), {
                                  title: '带图标箭头',
                                  icon: 'user',
                                  value: '设置',
                                  'is-link': ''
                                }),
                                t(l(m), {
                                  title: '描述信息',
                                  label: '辅助说明文字',
                                  value: '详情',
                                  'is-link': ''
                                })
                              ]),
                              _: 1
                            }
                          ))
                        : r.value === 'tag'
                          ? (p(),
                            v('div', qe, [
                              e[41] || (e[41] = n('div', { class: 'sim-label' }, '标签样式', -1)),
                              n('div', Ne, [
                                t(
                                  l(x),
                                  { type: 'primary' },
                                  {
                                    default: s(() => e[34] || (e[34] = [o('主要')])),
                                    _: 1,
                                    __: [34]
                                  }
                                ),
                                t(
                                  l(x),
                                  { type: 'success' },
                                  {
                                    default: s(() => e[35] || (e[35] = [o('成功')])),
                                    _: 1,
                                    __: [35]
                                  }
                                ),
                                t(
                                  l(x),
                                  { type: 'warning', round: '' },
                                  {
                                    default: s(() => e[36] || (e[36] = [o('圆角')])),
                                    _: 1,
                                    __: [36]
                                  }
                                ),
                                t(
                                  l(x),
                                  { type: 'danger', plain: '' },
                                  {
                                    default: s(() => e[37] || (e[37] = [o('空心')])),
                                    _: 1,
                                    __: [37]
                                  }
                                )
                              ]),
                              e[42] || (e[42] = n('div', { class: 'sim-label' }, '徽标提示', -1)),
                              n('div', Me, [
                                t(
                                  l(T),
                                  { content: 5 },
                                  {
                                    default: s(() => [
                                      t(
                                        l(u),
                                        { size: 'small' },
                                        {
                                          default: s(() => e[38] || (e[38] = [o('消息')])),
                                          _: 1,
                                          __: [38]
                                        }
                                      )
                                    ]),
                                    _: 1
                                  }
                                ),
                                t(
                                  l(T),
                                  { content: 120, max: 99 },
                                  {
                                    default: s(() => [
                                      t(
                                        l(u),
                                        { size: 'small' },
                                        {
                                          default: s(() => e[39] || (e[39] = [o('通知')])),
                                          _: 1,
                                          __: [39]
                                        }
                                      )
                                    ]),
                                    _: 1
                                  }
                                ),
                                t(
                                  l(T),
                                  { dot: '' },
                                  {
                                    default: s(() => [
                                      t(
                                        l(u),
                                        { size: 'small' },
                                        {
                                          default: s(() => e[40] || (e[40] = [o('红点')])),
                                          _: 1,
                                          __: [40]
                                        }
                                      )
                                    ]),
                                    _: 1
                                  }
                                )
                              ])
                            ]))
                          : r.value === 'field' ||
                              r.value === 'search' ||
                              r.value === 'form-controls'
                            ? (p(),
                              v(
                                b,
                                { key: 3 },
                                [
                                  t(
                                    l(R),
                                    {
                                      modelValue: f.value,
                                      'onUpdate:modelValue': e[1] || (e[1] = a => (f.value = a)),
                                      placeholder: '搜索内容...',
                                      'show-action': ''
                                    },
                                    null,
                                    8,
                                    ['modelValue']
                                  ),
                                  t(
                                    l(V),
                                    { inset: '', title: '表单录入' },
                                    {
                                      default: s(() => [
                                        t(
                                          l(se),
                                          {
                                            modelValue: I.value,
                                            'onUpdate:modelValue':
                                              e[2] || (e[2] = a => (I.value = a)),
                                            label: '用户名',
                                            placeholder: '请输入',
                                            clearable: '',
                                            required: ''
                                          },
                                          null,
                                          8,
                                          ['modelValue']
                                        ),
                                        t(
                                          l(m),
                                          { title: '开关', center: '' },
                                          {
                                            value: s(() => [
                                              t(
                                                l(ae),
                                                {
                                                  modelValue: L.value,
                                                  'onUpdate:modelValue':
                                                    e[3] || (e[3] = a => (L.value = a))
                                                },
                                                null,
                                                8,
                                                ['modelValue']
                                              )
                                            ]),
                                            _: 1
                                          }
                                        ),
                                        t(
                                          l(m),
                                          { title: '步进器', center: '' },
                                          {
                                            value: s(() => [
                                              t(
                                                l(oe),
                                                {
                                                  modelValue: $.value,
                                                  'onUpdate:modelValue':
                                                    e[4] || (e[4] = a => ($.value = a))
                                                },
                                                null,
                                                8,
                                                ['modelValue']
                                              )
                                            ]),
                                            _: 1
                                          }
                                        ),
                                        t(
                                          l(m),
                                          { title: '评分', center: '' },
                                          {
                                            value: s(() => [
                                              t(
                                                l(ie),
                                                {
                                                  modelValue: A.value,
                                                  'onUpdate:modelValue':
                                                    e[5] || (e[5] = a => (A.value = a))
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
                                  )
                                ],
                                64
                              ))
                            : r.value === 'picker'
                              ? (p(),
                                U(
                                  l(ne),
                                  {
                                    key: 4,
                                    modelValue: G.value,
                                    'onUpdate:modelValue': e[6] || (e[6] = a => (G.value = a)),
                                    title: '选择城市',
                                    columns: [
                                      { text: '上海', value: 'sh' },
                                      { text: '北京', value: 'bj' },
                                      { text: '杭州', value: 'hz' }
                                    ]
                                  },
                                  null,
                                  8,
                                  ['modelValue']
                                ))
                              : r.value === 'popup' ||
                                  r.value === 'toast' ||
                                  r.value === 'action-sheet'
                                ? (p(),
                                  v(
                                    b,
                                    { key: 5 },
                                    [
                                      n('div', Fe, [
                                        e[47] ||
                                          (e[47] = n(
                                            'div',
                                            { class: 'sim-label' },
                                            '所有弹层与提示均隔离在手机视口内',
                                            -1
                                          )),
                                        t(
                                          l(u),
                                          {
                                            type: 'primary',
                                            block: '',
                                            round: '',
                                            onClick: e[7] || (e[7] = a => l(W)('操作成功'))
                                          },
                                          {
                                            default: s(() => e[43] || (e[43] = [o('成功 Toast')])),
                                            _: 1,
                                            __: [43]
                                          }
                                        ),
                                        t(
                                          l(u),
                                          { block: '', round: '', onClick: Y },
                                          {
                                            default: s(
                                              () => e[44] || (e[44] = [o('确认弹窗 Dialog')])
                                            ),
                                            _: 1,
                                            __: [44]
                                          }
                                        ),
                                        t(
                                          l(u),
                                          {
                                            block: '',
                                            round: '',
                                            onClick: e[8] || (e[8] = a => (S.value = !0))
                                          },
                                          {
                                            default: s(
                                              () =>
                                                e[45] || (e[45] = [o('底部 Liquid Glass Popup')])
                                            ),
                                            _: 1,
                                            __: [45]
                                          }
                                        ),
                                        t(
                                          l(u),
                                          {
                                            type: 'warning',
                                            block: '',
                                            round: '',
                                            onClick: e[9] || (e[9] = a => (z.value = !0))
                                          },
                                          {
                                            default: s(
                                              () => e[46] || (e[46] = [o('打开 ActionSheet')])
                                            ),
                                            _: 1,
                                            __: [46]
                                          }
                                        )
                                      ]),
                                      t(
                                        l(ue),
                                        {
                                          show: S.value,
                                          'onUpdate:show': e[10] || (e[10] = a => (S.value = a)),
                                          position: 'bottom',
                                          round: '',
                                          closeable: ''
                                        },
                                        {
                                          default: s(
                                            () =>
                                              e[48] ||
                                              (e[48] = [
                                                n(
                                                  'div',
                                                  { style: { padding: '28px 20px' } },
                                                  [
                                                    n('strong', null, 'Liquid Glass 弹出层'),
                                                    n(
                                                      'p',
                                                      {
                                                        style: {
                                                          'font-size': '13px',
                                                          opacity: '0.75'
                                                        }
                                                      },
                                                      '支持暗黑模式、安全区适配与返回键关闭，且严格限定在手机预览框内。'
                                                    )
                                                  ],
                                                  -1
                                                )
                                              ])
                                          ),
                                          _: 1,
                                          __: [48]
                                        },
                                        8,
                                        ['show']
                                      ),
                                      t(
                                        l(re),
                                        {
                                          show: z.value,
                                          'onUpdate:show': e[11] || (e[11] = a => (z.value = a)),
                                          description: '快捷操作',
                                          actions: [
                                            { name: '分享好友' },
                                            { name: '复制链接' },
                                            { name: '删除', color: '#ff4d4f' }
                                          ]
                                        },
                                        null,
                                        8,
                                        ['show']
                                      )
                                    ],
                                    64
                                  ))
                                : r.value === 'pull-refresh' || r.value === 'swipe'
                                  ? (p(),
                                    v(
                                      b,
                                      { key: 6 },
                                      [
                                        n('div', Ke, [
                                          t(
                                            l(de),
                                            {
                                              autoplay: 3e3,
                                              style: {
                                                'border-radius': '12px',
                                                'margin-bottom': '12px'
                                              }
                                            },
                                            {
                                              default: s(() => [
                                                (p(),
                                                v(
                                                  b,
                                                  null,
                                                  me(['#4827ec', '#2563eb', '#059669'], (a, E) =>
                                                    t(
                                                      l(pe),
                                                      { key: E },
                                                      {
                                                        default: s(() => [
                                                          n(
                                                            'div',
                                                            {
                                                              style: ve({
                                                                height: '120px',
                                                                background: a,
                                                                color: '#fff',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                fontWeight: 600
                                                              })
                                                            },
                                                            ' Banner ' + B(E + 1),
                                                            5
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
                                        t(
                                          l(fe),
                                          { 'right-width': 76 },
                                          {
                                            right: s(() => [
                                              t(
                                                l(u),
                                                {
                                                  type: 'danger',
                                                  square: '',
                                                  style: { width: '76px', height: '100%' },
                                                  onClick: e[12] || (e[12] = a => l(P)('已删除'))
                                                },
                                                {
                                                  default: s(
                                                    () => e[49] || (e[49] = [o(' 删除 ')])
                                                  ),
                                                  _: 1,
                                                  __: [49]
                                                }
                                              )
                                            ]),
                                            default: s(() => [
                                              t(l(m), { title: '左滑露出操作', value: '向左滑' })
                                            ]),
                                            _: 1
                                          }
                                        )
                                      ],
                                      64
                                    ))
                                  : r.value === 'commerce'
                                    ? (p(),
                                      v(
                                        b,
                                        { key: 7 },
                                        [
                                          t(
                                            l(ye),
                                            { content: 'W Design Mobile' },
                                            {
                                              default: s(() => [
                                                t(
                                                  l(V),
                                                  { inset: '', title: '电商与高级组件' },
                                                  {
                                                    default: s(() => [
                                                      t(
                                                        l(m),
                                                        { title: '文本高亮' },
                                                        {
                                                          value: s(() => [
                                                            t(l(ge), {
                                                              keywords: 'Glass',
                                                              'source-string': 'Liquid Glass'
                                                            })
                                                          ]),
                                                          _: 1
                                                        }
                                                      ),
                                                      t(
                                                        l(m),
                                                        { title: '密码输入' },
                                                        {
                                                          value: s(() => [
                                                            n(
                                                              'span',
                                                              Ee,
                                                              '已输入 ' + B(y.value.length) + '/6',
                                                              1
                                                            )
                                                          ]),
                                                          _: 1
                                                        }
                                                      )
                                                    ]),
                                                    _: 1
                                                  }
                                                ),
                                                n('div', Re, [
                                                  t(
                                                    l(be),
                                                    {
                                                      value: y.value,
                                                      focused: '',
                                                      onFocus:
                                                        e[13] || (e[13] = a => (g.value = !0))
                                                    },
                                                    null,
                                                    8,
                                                    ['value']
                                                  )
                                                ]),
                                                n('div', je, [
                                                  t(
                                                    l(u),
                                                    {
                                                      size: 'small',
                                                      block: '',
                                                      onClick:
                                                        e[14] || (e[14] = a => (g.value = !g.value))
                                                    },
                                                    {
                                                      default: s(() => [
                                                        o(
                                                          B(
                                                            g.value
                                                              ? '收起数字键盘'
                                                              : '打开数字键盘'
                                                          ),
                                                          1
                                                        )
                                                      ]),
                                                      _: 1
                                                    }
                                                  ),
                                                  t(
                                                    l(u),
                                                    {
                                                      type: 'primary',
                                                      size: 'small',
                                                      block: '',
                                                      onClick:
                                                        e[15] || (e[15] = a => (_.value = !0))
                                                    },
                                                    {
                                                      default: s(
                                                        () => e[50] || (e[50] = [o('打开分享面板')])
                                                      ),
                                                      _: 1,
                                                      __: [50]
                                                    }
                                                  )
                                                ])
                                              ]),
                                              _: 1
                                            }
                                          ),
                                          t(
                                            l(we),
                                            {
                                              show: g.value,
                                              'onUpdate:show':
                                                e[16] || (e[16] = a => (g.value = a)),
                                              'extra-key': '.',
                                              onInput: Q,
                                              onDelete: X
                                            },
                                            null,
                                            8,
                                            ['show']
                                          ),
                                          t(
                                            l(ke),
                                            {
                                              show: _.value,
                                              'onUpdate:show':
                                                e[17] || (e[17] = a => (_.value = a)),
                                              options: [
                                                { name: '微信', icon: 'message' },
                                                { name: '复制链接', icon: 'link' },
                                                { name: '分享海报', icon: 'image' }
                                              ],
                                              onSelect: Z
                                            },
                                            null,
                                            8,
                                            ['show']
                                          ),
                                          t(l(_e), {
                                            price: 3050,
                                            'safe-area-inset-bottom': !1,
                                            style: { position: 'static', 'margin-top': '8px' },
                                            onSubmit: e[18] || (e[18] = a => l(W)('提交成功'))
                                          })
                                        ],
                                        64
                                      ))
                                    : (p(),
                                      v(
                                        b,
                                        { key: 8 },
                                        [
                                          t(l(We), {
                                            text: 'W Design Mobile：支持 iframe 隔离真机预览与动态皮肤联动！',
                                            mode: 'closeable'
                                          }),
                                          t(
                                            l(R),
                                            {
                                              modelValue: f.value,
                                              'onUpdate:modelValue':
                                                e[19] || (e[19] = a => (f.value = a)),
                                              placeholder: '搜索移动端组件'
                                            },
                                            null,
                                            8,
                                            ['modelValue']
                                          ),
                                          t(
                                            l(Ve),
                                            {
                                              modelValue: q.value,
                                              'onUpdate:modelValue':
                                                e[21] || (e[21] = a => (q.value = a))
                                            },
                                            {
                                              default: s(() => [
                                                t(
                                                  l(j),
                                                  { name: 0, title: '概览' },
                                                  {
                                                    default: s(() => [
                                                      t(
                                                        l(V),
                                                        { inset: '' },
                                                        {
                                                          default: s(() => [
                                                            t(l(m), {
                                                              title: '主题皮肤',
                                                              value: '随顶部换肤实时联动'
                                                            }),
                                                            t(
                                                              l(m),
                                                              { title: '当前进度', center: '' },
                                                              {
                                                                value: s(() => [
                                                                  t(l(xe), {
                                                                    percentage: 72,
                                                                    style: { width: '110px' }
                                                                  })
                                                                ]),
                                                                _: 1
                                                              }
                                                            ),
                                                            t(
                                                              l(m),
                                                              { title: '活动倒计时', center: '' },
                                                              {
                                                                value: s(() => [
                                                                  t(l(Ce), { time: 3600 * 1e3 })
                                                                ]),
                                                                _: 1
                                                              }
                                                            )
                                                          ]),
                                                          _: 1
                                                        }
                                                      )
                                                    ]),
                                                    _: 1
                                                  }
                                                ),
                                                t(
                                                  l(j),
                                                  { name: 1, title: '折叠' },
                                                  {
                                                    default: s(() => [
                                                      t(
                                                        l(Se),
                                                        {
                                                          modelValue: N.value,
                                                          'onUpdate:modelValue':
                                                            e[20] || (e[20] = a => (N.value = a)),
                                                          accordion: ''
                                                        },
                                                        {
                                                          default: s(() => [
                                                            t(
                                                              l(O),
                                                              { name: '1', title: 'Liquid Glass' },
                                                              {
                                                                default: s(
                                                                  () =>
                                                                    e[51] ||
                                                                    (e[51] = [
                                                                      o(
                                                                        '支持 135° 镜面高光与暗黑模式'
                                                                      )
                                                                    ])
                                                                ),
                                                                _: 1,
                                                                __: [51]
                                                              }
                                                            ),
                                                            t(
                                                              l(O),
                                                              {
                                                                name: '2',
                                                                title: 'iframe 隔离预览'
                                                              },
                                                              {
                                                                default: s(
                                                                  () =>
                                                                    e[52] ||
                                                                    (e[52] = [
                                                                      o(
                                                                        '弹窗、Toast 等严格限制在手机视口内'
                                                                      )
                                                                    ])
                                                                ),
                                                                _: 1,
                                                                __: [52]
                                                              }
                                                            )
                                                          ]),
                                                          _: 1
                                                        },
                                                        8,
                                                        ['modelValue']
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
                  ]),
                  t(
                    l(ze),
                    {
                      modelValue: M.value,
                      'onUpdate:modelValue': e[22] || (e[22] = a => (M.value = a)),
                      fixed: !1
                    },
                    {
                      default: s(() => [
                        t(
                          l(D),
                          { name: 0, icon: 'home' },
                          { default: s(() => e[53] || (e[53] = [o('首页')])), _: 1, __: [53] }
                        ),
                        t(
                          l(D),
                          { name: 1, icon: 'appstore', badge: '4' },
                          { default: s(() => e[54] || (e[54] = [o('组件')])), _: 1, __: [54] }
                        ),
                        t(
                          l(D),
                          { name: 2, icon: 'user', dot: '' },
                          { default: s(() => e[55] || (e[55] = [o('我的')])), _: 1, __: [55] }
                        )
                      ]),
                      _: 1
                    },
                    8,
                    ['modelValue']
                  )
                ])
              ]),
              _: 1
            },
            8,
            ['theme', 'theme-overrides']
          )
        )
      )
    }
  }),
  He = (C, r) => {
    const w = C.__vccOpts || C
    for (const [k, f] of r) w[k] = f
    return w
  },
  Je = He(Oe, [['__scopeId', 'data-v-3c25e75f']]),
  H = Be(Je)
H.use(Pe)
H.mount('#app')
