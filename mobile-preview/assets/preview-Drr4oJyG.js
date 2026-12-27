import {
  d as ae,
  r as d,
  c as oe,
  V as ie,
  X as ne,
  g as D,
  o as m,
  w as s,
  f as i,
  e as t,
  u as l,
  W as ue,
  b as v,
  H as n,
  J as o,
  I as V,
  v as _,
  x as p,
  Y as x,
  Z as P,
  F as f,
  i as J,
  D as de,
  y as re,
  E as me,
  G as pe,
  P as ve,
  O as fe,
  Q as ye,
  j as ge,
  k as we,
  l as be,
  n as ke,
  t as T,
  K as We,
  s as B,
  _ as Ve,
  $ as _e,
  a0 as xe,
  a1 as Ce,
  a2 as Se,
  a3 as ze,
  a4 as Ue,
  a5 as Q,
  a6 as De,
  a7 as I,
  a8 as Pe,
  a9 as Te,
  aa as Be,
  h as Ie,
  B as $e,
  C as X,
  z as Le,
  A as Ne,
  ab as Ae,
  ac as Y,
  M as Ge,
  N as $,
  R as qe,
  S as Me,
  T as Fe,
  U as Ke
} from './index-Dpkc4p99.js'
const Re = { class: 'sim-screen' },
  Ee = { class: 'sim-body' },
  je = { key: 0, class: 'sim-block' },
  Oe = { class: 'sim-row' },
  He = { class: 'sim-row' },
  Je = { class: 'sim-glass-stage' },
  Qe = { key: 2, class: 'sim-block' },
  Xe = { class: 'sim-row' },
  Ye = { class: 'sim-row' },
  Ze = { class: 'sim-block' },
  ce = { style: { padding: '12px' } },
  he = { style: { 'font-size': '12px', opacity: '0.7' } },
  el = { style: { 'margin-top': '12px' } },
  ll = { style: { padding: '16px', display: 'flex', 'flex-direction': 'column', gap: '8px' } },
  tl = { class: 'sim-block' },
  sl = { class: 'sim-row', style: { 'align-items': 'center' } },
  al = ae({
    __name: 'PreviewApp',
    setup(C) {
      const r = d('index'),
        b = d(!1),
        k = d('#4827ec'),
        y = d(''),
        L = d('Alice'),
        N = d(!0),
        A = d(2),
        G = d(4),
        q = d(['sh']),
        S = d(!1),
        z = d(!1),
        W = d(!1),
        M = d(0),
        F = d('1'),
        K = d(0),
        g = d('12'),
        w = d(!1),
        R = d('all'),
        E = d('default'),
        U = d(1),
        c = d(72),
        h = oe(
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
              commerce: '电商与高级组件',
              'vant-plus': 'Vant 对标扩展组件'
            })[r.value] || 'W Design Mobile'
        ),
        j = u => {
          typeof u.section == 'string' && (r.value = u.section),
            typeof u.dark == 'boolean' && (b.value = u.dark),
            typeof u.primaryColor == 'string' && u.primaryColor && (k.value = u.primaryColor)
        },
        O = u => {
          u.data && u.data.type === 'w-mobile-sim-sync' && j(u.data)
        },
        ee = u => {
          g.value.length < 6 && (g.value += u)
        },
        le = () => {
          g.value = g.value.slice(0, -1)
        },
        te = () => {
          Me({ title: '操作确认', message: '该确认弹窗完全隔离在手机模拟器的 iframe 内。' })
            .then(() => V('已确认'))
            .catch(() => B('已取消'))
        },
        se = u => {
          B(u.name), (W.value = !1)
        }
      return (
        ie(() => {
          const u = new URLSearchParams(window.location.search)
          j({
            section: u.get('section') || void 0,
            dark: u.get('dark') === '1',
            primaryColor: u.get('primary') || void 0
          }),
            window.addEventListener('message', O)
        }),
        ne(() => {
          window.removeEventListener('message', O)
        }),
        (u, e) => (
          m(),
          D(
            l(qe),
            {
              theme: b.value ? 'dark' : 'light',
              'theme-overrides': { primaryColor: k.value },
              class: 'sim-provider'
            },
            {
              default: s(() => [
                i('div', Re, [
                  t(l(ue), { title: h.value, 'left-arrow': '', fixed: !1 }, null, 8, ['title']),
                  i('div', Ee, [
                    r.value === 'button'
                      ? (m(),
                        v('div', je, [
                          e[37] ||
                            (e[37] = i(
                              'div',
                              { class: 'sim-label' },
                              '按钮类型与 Liquid Glass',
                              -1
                            )),
                          i('div', Oe, [
                            t(
                              l(n),
                              { type: 'primary', size: 'small' },
                              { default: s(() => e[27] || (e[27] = [o('主要')])), _: 1, __: [27] }
                            ),
                            t(
                              l(n),
                              { type: 'success', size: 'small' },
                              { default: s(() => e[28] || (e[28] = [o('成功')])), _: 1, __: [28] }
                            ),
                            t(
                              l(n),
                              { type: 'warning', size: 'small' },
                              { default: s(() => e[29] || (e[29] = [o('警告')])), _: 1, __: [29] }
                            ),
                            t(
                              l(n),
                              { type: 'danger', size: 'small' },
                              { default: s(() => e[30] || (e[30] = [o('危险')])), _: 1, __: [30] }
                            )
                          ]),
                          i('div', He, [
                            t(
                              l(n),
                              { type: 'primary', plain: '', hairline: '', size: 'small' },
                              { default: s(() => e[31] || (e[31] = [o('细边框')])), _: 1, __: [31] }
                            ),
                            t(
                              l(n),
                              { type: 'primary', round: '', size: 'small' },
                              { default: s(() => e[32] || (e[32] = [o('圆角')])), _: 1, __: [32] }
                            ),
                            t(
                              l(n),
                              { type: 'primary', icon: 'cart', size: 'small' },
                              { default: s(() => e[33] || (e[33] = [o('图标')])), _: 1, __: [33] }
                            )
                          ]),
                          i('div', Je, [
                            t(
                              l(n),
                              { glass: '', round: '', size: 'small' },
                              {
                                default: s(() => e[34] || (e[34] = [o('Liquid Glass')])),
                                _: 1,
                                __: [34]
                              }
                            ),
                            t(
                              l(n),
                              { glass: '', icon: 'heart', size: 'small' },
                              { default: s(() => e[35] || (e[35] = [o('收藏')])), _: 1, __: [35] }
                            )
                          ]),
                          t(
                            l(n),
                            {
                              type: 'primary',
                              block: '',
                              round: '',
                              onClick: e[0] || (e[0] = a => l(V)('点击主按钮'))
                            },
                            {
                              default: s(() => e[36] || (e[36] = [o(' 通栏主按钮 ')])),
                              _: 1,
                              __: [36]
                            }
                          )
                        ]))
                      : r.value === 'cell'
                        ? (m(),
                          D(
                            l(_),
                            { key: 1, inset: '', title: '卡片式分组' },
                            {
                              default: s(() => [
                                t(l(p), { title: '单元格', value: '内容' }),
                                t(l(p), {
                                  title: '带图标箭头',
                                  icon: 'user',
                                  value: '设置',
                                  'is-link': ''
                                }),
                                t(l(p), {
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
                          ? (m(),
                            v('div', Qe, [
                              e[45] || (e[45] = i('div', { class: 'sim-label' }, '标签样式', -1)),
                              i('div', Xe, [
                                t(
                                  l(x),
                                  { type: 'primary' },
                                  {
                                    default: s(() => e[38] || (e[38] = [o('主要')])),
                                    _: 1,
                                    __: [38]
                                  }
                                ),
                                t(
                                  l(x),
                                  { type: 'success' },
                                  {
                                    default: s(() => e[39] || (e[39] = [o('成功')])),
                                    _: 1,
                                    __: [39]
                                  }
                                ),
                                t(
                                  l(x),
                                  { type: 'warning', round: '' },
                                  {
                                    default: s(() => e[40] || (e[40] = [o('圆角')])),
                                    _: 1,
                                    __: [40]
                                  }
                                ),
                                t(
                                  l(x),
                                  { type: 'danger', plain: '' },
                                  {
                                    default: s(() => e[41] || (e[41] = [o('空心')])),
                                    _: 1,
                                    __: [41]
                                  }
                                )
                              ]),
                              e[46] || (e[46] = i('div', { class: 'sim-label' }, '徽标提示', -1)),
                              i('div', Ye, [
                                t(
                                  l(P),
                                  { content: 5 },
                                  {
                                    default: s(() => [
                                      t(
                                        l(n),
                                        { size: 'small' },
                                        {
                                          default: s(() => e[42] || (e[42] = [o('消息')])),
                                          _: 1,
                                          __: [42]
                                        }
                                      )
                                    ]),
                                    _: 1
                                  }
                                ),
                                t(
                                  l(P),
                                  { content: 120, max: 99 },
                                  {
                                    default: s(() => [
                                      t(
                                        l(n),
                                        { size: 'small' },
                                        {
                                          default: s(() => e[43] || (e[43] = [o('通知')])),
                                          _: 1,
                                          __: [43]
                                        }
                                      )
                                    ]),
                                    _: 1
                                  }
                                ),
                                t(
                                  l(P),
                                  { dot: '' },
                                  {
                                    default: s(() => [
                                      t(
                                        l(n),
                                        { size: 'small' },
                                        {
                                          default: s(() => e[44] || (e[44] = [o('红点')])),
                                          _: 1,
                                          __: [44]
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
                            ? (m(),
                              v(
                                f,
                                { key: 3 },
                                [
                                  t(
                                    l(J),
                                    {
                                      modelValue: y.value,
                                      'onUpdate:modelValue': e[1] || (e[1] = a => (y.value = a)),
                                      placeholder: '搜索内容...',
                                      'show-action': ''
                                    },
                                    null,
                                    8,
                                    ['modelValue']
                                  ),
                                  t(
                                    l(_),
                                    { inset: '', title: '表单录入' },
                                    {
                                      default: s(() => [
                                        t(
                                          l(de),
                                          {
                                            modelValue: L.value,
                                            'onUpdate:modelValue':
                                              e[2] || (e[2] = a => (L.value = a)),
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
                                          l(p),
                                          { title: '开关', center: '' },
                                          {
                                            value: s(() => [
                                              t(
                                                l(re),
                                                {
                                                  modelValue: N.value,
                                                  'onUpdate:modelValue':
                                                    e[3] || (e[3] = a => (N.value = a))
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
                                          l(p),
                                          { title: '步进器', center: '' },
                                          {
                                            value: s(() => [
                                              t(
                                                l(me),
                                                {
                                                  modelValue: A.value,
                                                  'onUpdate:modelValue':
                                                    e[4] || (e[4] = a => (A.value = a))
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
                                          l(p),
                                          { title: '评分', center: '' },
                                          {
                                            value: s(() => [
                                              t(
                                                l(pe),
                                                {
                                                  modelValue: G.value,
                                                  'onUpdate:modelValue':
                                                    e[5] || (e[5] = a => (G.value = a))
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
                              ? (m(),
                                D(
                                  l(ve),
                                  {
                                    key: 4,
                                    modelValue: q.value,
                                    'onUpdate:modelValue': e[6] || (e[6] = a => (q.value = a)),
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
                                ? (m(),
                                  v(
                                    f,
                                    { key: 5 },
                                    [
                                      i('div', Ze, [
                                        e[51] ||
                                          (e[51] = i(
                                            'div',
                                            { class: 'sim-label' },
                                            '所有弹层与提示均隔离在手机视口内',
                                            -1
                                          )),
                                        t(
                                          l(n),
                                          {
                                            type: 'primary',
                                            block: '',
                                            round: '',
                                            onClick: e[7] || (e[7] = a => l(V)('操作成功'))
                                          },
                                          {
                                            default: s(
                                              () => e[47] || (e[47] = [o(' 成功 Toast ')])
                                            ),
                                            _: 1,
                                            __: [47]
                                          }
                                        ),
                                        t(
                                          l(n),
                                          { block: '', round: '', onClick: te },
                                          {
                                            default: s(
                                              () => e[48] || (e[48] = [o('确认弹窗 Dialog')])
                                            ),
                                            _: 1,
                                            __: [48]
                                          }
                                        ),
                                        t(
                                          l(n),
                                          {
                                            block: '',
                                            round: '',
                                            onClick: e[8] || (e[8] = a => (S.value = !0))
                                          },
                                          {
                                            default: s(
                                              () =>
                                                e[49] || (e[49] = [o('底部 Liquid Glass Popup')])
                                            ),
                                            _: 1,
                                            __: [49]
                                          }
                                        ),
                                        t(
                                          l(n),
                                          {
                                            type: 'warning',
                                            block: '',
                                            round: '',
                                            onClick: e[9] || (e[9] = a => (z.value = !0))
                                          },
                                          {
                                            default: s(
                                              () => e[50] || (e[50] = [o(' 打开 ActionSheet ')])
                                            ),
                                            _: 1,
                                            __: [50]
                                          }
                                        )
                                      ]),
                                      t(
                                        l(fe),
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
                                              e[52] ||
                                              (e[52] = [
                                                i(
                                                  'div',
                                                  { style: { padding: '28px 20px' } },
                                                  [
                                                    i('strong', null, 'Liquid Glass 弹出层'),
                                                    i(
                                                      'p',
                                                      {
                                                        style: {
                                                          'font-size': '13px',
                                                          opacity: '0.75'
                                                        }
                                                      },
                                                      ' 支持暗黑模式、安全区适配与返回键关闭，且严格限定在手机预览框内。 '
                                                    )
                                                  ],
                                                  -1
                                                )
                                              ])
                                          ),
                                          _: 1,
                                          __: [52]
                                        },
                                        8,
                                        ['show']
                                      ),
                                      t(
                                        l(ye),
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
                                  ? (m(),
                                    v(
                                      f,
                                      { key: 6 },
                                      [
                                        i('div', ce, [
                                          t(
                                            l(ge),
                                            {
                                              autoplay: 3e3,
                                              style: {
                                                'border-radius': '12px',
                                                'margin-bottom': '12px'
                                              }
                                            },
                                            {
                                              default: s(() => [
                                                (m(),
                                                v(
                                                  f,
                                                  null,
                                                  we(['#4827ec', '#2563eb', '#059669'], (a, H) =>
                                                    t(
                                                      l(be),
                                                      { key: H },
                                                      {
                                                        default: s(() => [
                                                          i(
                                                            'div',
                                                            {
                                                              style: ke({
                                                                height: '120px',
                                                                background: a,
                                                                color: '#fff',
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                fontWeight: 600
                                                              })
                                                            },
                                                            ' Banner ' + T(H + 1),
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
                                          l(We),
                                          { 'right-width': 76 },
                                          {
                                            right: s(() => [
                                              t(
                                                l(n),
                                                {
                                                  type: 'danger',
                                                  square: '',
                                                  style: { width: '76px', height: '100%' },
                                                  onClick: e[12] || (e[12] = a => l(B)('已删除'))
                                                },
                                                {
                                                  default: s(
                                                    () => e[53] || (e[53] = [o(' 删除 ')])
                                                  ),
                                                  _: 1,
                                                  __: [53]
                                                }
                                              )
                                            ]),
                                            default: s(() => [
                                              t(l(p), { title: '左滑露出操作', value: '向左滑' })
                                            ]),
                                            _: 1
                                          }
                                        )
                                      ],
                                      64
                                    ))
                                  : r.value === 'commerce'
                                    ? (m(),
                                      v(
                                        f,
                                        { key: 7 },
                                        [
                                          t(
                                            l(Ve),
                                            { content: 'W Design Mobile' },
                                            {
                                              default: s(() => [
                                                t(
                                                  l(_),
                                                  { inset: '', title: '电商与高级组件' },
                                                  {
                                                    default: s(() => [
                                                      t(
                                                        l(p),
                                                        { title: '文本高亮' },
                                                        {
                                                          value: s(() => [
                                                            t(l(_e), {
                                                              keywords: 'Glass',
                                                              'source-string': 'Liquid Glass'
                                                            })
                                                          ]),
                                                          _: 1
                                                        }
                                                      ),
                                                      t(
                                                        l(p),
                                                        { title: '密码输入' },
                                                        {
                                                          value: s(() => [
                                                            i(
                                                              'span',
                                                              he,
                                                              '已输入 ' + T(g.value.length) + '/6',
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
                                                i('div', el, [
                                                  t(
                                                    l(xe),
                                                    {
                                                      value: g.value,
                                                      focused: '',
                                                      onFocus:
                                                        e[13] || (e[13] = a => (w.value = !0))
                                                    },
                                                    null,
                                                    8,
                                                    ['value']
                                                  )
                                                ]),
                                                i('div', ll, [
                                                  t(
                                                    l(n),
                                                    {
                                                      size: 'small',
                                                      block: '',
                                                      onClick:
                                                        e[14] || (e[14] = a => (w.value = !w.value))
                                                    },
                                                    {
                                                      default: s(() => [
                                                        o(
                                                          T(
                                                            w.value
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
                                                    l(n),
                                                    {
                                                      type: 'primary',
                                                      size: 'small',
                                                      block: '',
                                                      onClick:
                                                        e[15] || (e[15] = a => (W.value = !0))
                                                    },
                                                    {
                                                      default: s(
                                                        () =>
                                                          e[54] || (e[54] = [o(' 打开分享面板 ')])
                                                      ),
                                                      _: 1,
                                                      __: [54]
                                                    }
                                                  )
                                                ])
                                              ]),
                                              _: 1
                                            }
                                          ),
                                          t(
                                            l(Ce),
                                            {
                                              show: w.value,
                                              'onUpdate:show':
                                                e[16] || (e[16] = a => (w.value = a)),
                                              'extra-key': '.',
                                              onInput: ee,
                                              onDelete: le
                                            },
                                            null,
                                            8,
                                            ['show']
                                          ),
                                          t(
                                            l(Se),
                                            {
                                              show: W.value,
                                              'onUpdate:show':
                                                e[17] || (e[17] = a => (W.value = a)),
                                              options: [
                                                { name: '微信', icon: 'message' },
                                                { name: '复制链接', icon: 'link' },
                                                { name: '分享海报', icon: 'image' }
                                              ],
                                              onSelect: se
                                            },
                                            null,
                                            8,
                                            ['show']
                                          ),
                                          t(l(ze), {
                                            price: 3050,
                                            'safe-area-inset-bottom': !1,
                                            style: { position: 'static', 'margin-top': '8px' },
                                            onSubmit: e[18] || (e[18] = a => l(V)('提交成功'))
                                          })
                                        ],
                                        64
                                      ))
                                    : r.value === 'vant-plus'
                                      ? (m(),
                                        v(
                                          f,
                                          { key: 8 },
                                          [
                                            t(l(Ue), null, {
                                              default: s(() => [
                                                t(
                                                  l(Q),
                                                  {
                                                    modelValue: R.value,
                                                    'onUpdate:modelValue':
                                                      e[19] || (e[19] = a => (R.value = a)),
                                                    options: [
                                                      { text: '全部商品', value: 'all' },
                                                      { text: '新款上架', value: 'new' }
                                                    ]
                                                  },
                                                  null,
                                                  8,
                                                  ['modelValue']
                                                ),
                                                t(
                                                  l(Q),
                                                  {
                                                    modelValue: E.value,
                                                    'onUpdate:modelValue':
                                                      e[20] || (e[20] = a => (E.value = a)),
                                                    options: [
                                                      { text: '默认排序', value: 'default' },
                                                      { text: '销量优先', value: 'sales' }
                                                    ]
                                                  },
                                                  null,
                                                  8,
                                                  ['modelValue']
                                                )
                                              ]),
                                              _: 1
                                            }),
                                            i('div', tl, [
                                              t(
                                                l(De),
                                                { active: U.value },
                                                {
                                                  default: s(() => [
                                                    t(l(I), null, {
                                                      default: s(
                                                        () => e[55] || (e[55] = [o('下单')])
                                                      ),
                                                      _: 1,
                                                      __: [55]
                                                    }),
                                                    t(l(I), null, {
                                                      default: s(
                                                        () => e[56] || (e[56] = [o('发货')])
                                                      ),
                                                      _: 1,
                                                      __: [56]
                                                    }),
                                                    t(l(I), null, {
                                                      default: s(
                                                        () => e[57] || (e[57] = [o('完成')])
                                                      ),
                                                      _: 1,
                                                      __: [57]
                                                    })
                                                  ]),
                                                  _: 1
                                                },
                                                8,
                                                ['active']
                                              ),
                                              i('div', sl, [
                                                t(
                                                  l(Pe),
                                                  { 'current-rate': c.value, size: 68 },
                                                  null,
                                                  8,
                                                  ['current-rate']
                                                ),
                                                t(
                                                  l(n),
                                                  {
                                                    size: 'small',
                                                    onClick:
                                                      e[21] ||
                                                      (e[21] = a => (U.value = (U.value + 1) % 3))
                                                  },
                                                  {
                                                    default: s(
                                                      () => e[58] || (e[58] = [o('切换步骤')])
                                                    ),
                                                    _: 1,
                                                    __: [58]
                                                  }
                                                ),
                                                t(
                                                  l(n),
                                                  {
                                                    type: 'primary',
                                                    size: 'small',
                                                    onClick:
                                                      e[22] ||
                                                      (e[22] = a =>
                                                        l(Te)({
                                                          type: 'success',
                                                          message: '操作成功'
                                                        }))
                                                  },
                                                  {
                                                    default: s(
                                                      () => e[59] || (e[59] = [o(' Notify ')])
                                                    ),
                                                    _: 1,
                                                    __: [59]
                                                  }
                                                )
                                              ]),
                                              t(l(Be), {
                                                title: 'W Design Pro 耳机',
                                                desc: '空间音频 · 液态玻璃质感',
                                                price: '1299.00',
                                                'origin-price': '1599.00',
                                                num: '1',
                                                tag: '热卖'
                                              })
                                            ])
                                          ],
                                          64
                                        ))
                                      : (m(),
                                        v(
                                          f,
                                          { key: 9 },
                                          [
                                            t(l(Ie), {
                                              text: 'W Design Mobile：支持 iframe 隔离真机预览与动态皮肤联动！',
                                              mode: 'closeable'
                                            }),
                                            t(
                                              l(J),
                                              {
                                                modelValue: y.value,
                                                'onUpdate:modelValue':
                                                  e[23] || (e[23] = a => (y.value = a)),
                                                placeholder: '搜索移动端组件'
                                              },
                                              null,
                                              8,
                                              ['modelValue']
                                            ),
                                            t(
                                              l($e),
                                              {
                                                modelValue: M.value,
                                                'onUpdate:modelValue':
                                                  e[25] || (e[25] = a => (M.value = a))
                                              },
                                              {
                                                default: s(() => [
                                                  t(
                                                    l(X),
                                                    { name: 0, title: '概览' },
                                                    {
                                                      default: s(() => [
                                                        t(
                                                          l(_),
                                                          { inset: '' },
                                                          {
                                                            default: s(() => [
                                                              t(l(p), {
                                                                title: '主题皮肤',
                                                                value: '随顶部换肤实时联动'
                                                              }),
                                                              t(
                                                                l(p),
                                                                { title: '当前进度', center: '' },
                                                                {
                                                                  value: s(() => [
                                                                    t(l(Le), {
                                                                      percentage: 72,
                                                                      style: { width: '110px' }
                                                                    })
                                                                  ]),
                                                                  _: 1
                                                                }
                                                              ),
                                                              t(
                                                                l(p),
                                                                { title: '活动倒计时', center: '' },
                                                                {
                                                                  value: s(() => [
                                                                    t(l(Ne), { time: 3600 * 1e3 })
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
                                                    l(X),
                                                    { name: 1, title: '折叠' },
                                                    {
                                                      default: s(() => [
                                                        t(
                                                          l(Ae),
                                                          {
                                                            modelValue: F.value,
                                                            'onUpdate:modelValue':
                                                              e[24] || (e[24] = a => (F.value = a)),
                                                            accordion: ''
                                                          },
                                                          {
                                                            default: s(() => [
                                                              t(
                                                                l(Y),
                                                                {
                                                                  name: '1',
                                                                  title: 'Liquid Glass'
                                                                },
                                                                {
                                                                  default: s(
                                                                    () =>
                                                                      e[60] ||
                                                                      (e[60] = [
                                                                        o(
                                                                          ' 支持 135° 镜面高光与暗黑模式 '
                                                                        )
                                                                      ])
                                                                  ),
                                                                  _: 1,
                                                                  __: [60]
                                                                }
                                                              ),
                                                              t(
                                                                l(Y),
                                                                {
                                                                  name: '2',
                                                                  title: 'iframe 隔离预览'
                                                                },
                                                                {
                                                                  default: s(
                                                                    () =>
                                                                      e[61] ||
                                                                      (e[61] = [
                                                                        o(
                                                                          ' 弹窗、Toast 等严格限制在手机视口内 '
                                                                        )
                                                                      ])
                                                                  ),
                                                                  _: 1,
                                                                  __: [61]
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
                    l(Ge),
                    {
                      modelValue: K.value,
                      'onUpdate:modelValue': e[26] || (e[26] = a => (K.value = a)),
                      fixed: !1
                    },
                    {
                      default: s(() => [
                        t(
                          l($),
                          { name: 0, icon: 'home' },
                          { default: s(() => e[62] || (e[62] = [o('首页')])), _: 1, __: [62] }
                        ),
                        t(
                          l($),
                          { name: 1, icon: 'appstore', badge: '4' },
                          { default: s(() => e[63] || (e[63] = [o('组件')])), _: 1, __: [63] }
                        ),
                        t(
                          l($),
                          { name: 2, icon: 'user', dot: '' },
                          { default: s(() => e[64] || (e[64] = [o('我的')])), _: 1, __: [64] }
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
  ol = (C, r) => {
    const b = C.__vccOpts || C
    for (const [k, y] of r) b[k] = y
    return b
  },
  il = ol(al, [['__scopeId', 'data-v-3cea0ae2']]),
  Z = Fe(il)
Z.use(Ke)
Z.mount('#app')
