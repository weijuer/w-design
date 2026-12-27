# AGENTS.md — W Design Vue 开发总纲与工程规范手册

本手册为 **W Design Vue** 组件库的唯一权威开发规范（Single Source of Truth）。所有 AI Agent 与开发者在新增、重构或修复任何组件、Hook、工具函数或文档时，必须严格遵循本手册的全部约定，确保组件库在架构、视觉、命名、可访问性与工程质量上保持高度一致。

---

## 1. 仓库架构与包职责总纲

本项目为基于 **pnpm workspace + Vite + Vue 3 + TypeScript + SCSS** 的 Monorepo：

| 包路径 | 包名 | 职责 |
|---|---|---|
| `packages/components` | `@w-design/components` | 核心组件源码实现（每个组件独立目录、类型、样式与入口） |
| `packages/design-vue` | `w-design-vue` | PC 端组件库统一聚合发布包（全量注册 `components.ts`、ES/CJS/UMD/d.ts/CSS 产物） |
| `packages/design-mobile` | `w-design-mobile` | 企业级移动端组件库（`Wm` 前缀、`wm-` 样式前缀、安全区/触控手势/Liquid Glass 适配） |
| `packages/design-chat` | `w-design-chat` | AI 对话与 Web Components 扩展组件库 |
| `packages/icons` | `@w-design/icons` | 统一 SVG 图标组件包（ES/CJS/d.ts） |
| `packages/hooks` | `@w-design/hooks` | 通用 Vue 3 组合式 Hooks（`useEventListener`、`useDraggable`、`useRelation` 等） |
| `packages/utils` | `@w-design/utils` | 通用工具函数、`withInstall` 安装器、`WDesignVueResolver` 按需解析器 |
| `packages/constants` | `@w-design/constants` | 全局常量与 InjectionKey 约定 |
| `packages/eslint-config` | `@w-design/eslint-config` | 统一 ESLint Flat Config 规则 |
| `docs` | `w-design-docs` | VitePress 文档站点（含 `vue preview` 沙箱实时预览） |
| `play` | `@w-design/play` | 本地组件开发调试 Playground |
| `examples/admin` | `@w-design/example-admin` | 超级自媒体运营管理平台示例应用 |
| `examples/web` | `@w-design/example-web` | 企业官网 / 品牌展示示例应用 |

---

## 2. 命名与前缀规范（强制）

### 2.1 组件与文件命名
- **目录名**：全小写 `kebab-case`，如 `input-number`、`back-top`、`popconfirm`。
- **组件注册名**：必须使用 **PascalCase + `W` 前缀**，如 `WButton`、`WDrawer`、`WFormItem`。
  - 使用 `<script setup lang="ts">` 时**必须**显式声明 `defineOptions({ name: 'WComponentName' })`（禁止使用非标准的 `<script name="...">` 属性）。
- **导出变量**：`export const WComponentName = withInstall(ComponentName)`，默认导出主组件。

### 2.2 CSS 与 BEM 命名规范
- **统一类名前缀**：`w-`
- **Block**：`.w-<component>`（如 `.w-button`、`.w-drawer`、`.w-form-item`）
- **Element**：`.w-<component>__<element>`（如 `.w-drawer__header`、`.w-form-item__error`）
- **Modifier**：`.w-<component>--<modifier>`（如 `.w-button--primary`、`.w-drawer--right`）
- **状态类**：统一使用 `is-*`（如 `.is-disabled`、`.is-required`、`.is-error`、`.is-active`、`.is-bordered`）
- **交互状态**：所有可交互组件必须同时支持原生伪类与 `data-*` 属性，并保留 `:focus-visible` 焦点环：
  ```scss
  &:focus-visible {
    outline: 2px solid var(--focus, #4827ec);
    outline-offset: 2px;
  }
  ```

---

## 3. 设计令牌、公共样式与主题系统（Design Tokens & `_common`）

`packages/components/_common/` 为全库共享的底层设计系统，所有组件样式**禁止硬编码品牌色或语义色**，必须优先引用 `_root.scss` 中定义的三层 CSS Custom Properties，并提供回退值：

### 3.1 `_common` 公共模块职责
- `_root.scss`：三层设计令牌（基础调色板、语义动态派生色、表面/文字/边框/圆角/阴影/动效/Glass/Z-Index）及明暗主题、高对比度模式覆盖。
- `_glass.scss`：Liquid Glass 液态玻璃质感 Mixin（`@include liquid-glass`），包含高光描边、背景模糊与降透明度兼容。
- `_mixin.scss`：通用交互与布局 Mixin（`@include focus-ring`、`@include surface-card`、`@include truncate`、`@include reduced-motion`、`@include forced-colors-border`）。
- `_utils.scss`：全局原子工具类（`.sr-only`、`.sr-only-focusable`、`.w-glass`、`.w-surface`、`.w-surface-elevated`、`.w-tabular-nums`、`.w-truncate`、`.w-focus-ring`）。
- `_function.scss` / `_layout.scss` / `_animate.scss` / `_static.scss`：间距函数（`space($multiplier)`）、栅格/断点辅助、动画关键帧与静态基础规则。

### 3.2 三层 Design Tokens 体系
1. **Tier 1 — 基础调色板（Primitives & Brand）**：
   - `--color-primary` (`#4827ec`)、`--color-success` (`#52c41a`)、`--color-warning` (`#faad14`)、`--color-danger` (`#ff4d4f`)、`--color-info` (`#1890ff`)、`--color-default` (`#b4b4b4`)、`--focus`
2. **Tier 2 — 语义动态派生色（Semantic Dynamic Tints）**：
   - 使用 `color-mix(in oklab, ...)`（禁止在包含中性灰/黑白的混合中使用 `in oklch`，避免色相偏移）动态生成柔和背景与交互态：
   - `--w-primary-soft`、`--w-primary-hover`、`--w-primary-active`、`--w-success-soft`、`--w-warning-soft`、`--w-danger-soft`、`--w-info-soft`
3. **Tier 3 — 表面、文字、边框、动效与 Glass Tokens**：
   - **表面与文字**：`--w-bg-color`、`--w-bg-elevated`、`--w-text-color`、`--w-text-secondary`、`--w-border-color`、`--w-fill-light`、`--w-hover-bg`、`--w-skeleton-bg`（兼容 `--color-bg`、`--color-contrast-*`、`--w-border-color-default`）
   - **Liquid Glass**：`--w-glass-bg`、`--w-glass-bg-elevated`、`--w-glass-border`、`--w-glass-highlight`、`--w-glass-blur`、`--w-glass-shadow`；组件通过 `glass` Prop 或 `.w-glass` / `@include liquid-glass` 启用，并在 `@media (prefers-reduced-transparency: reduce)` 下自动降级为不透明表面。
   - **圆角、阴影、焦点与动效**：`--w-radius-tiny` (`4px`) / `small` (`8px`) / `medium` (`12px`) / `large` (`14px`) / `full` (`9999px`)；`--w-shadow-xs/sm/md/lg`；`--w-focus-ring`；`--w-duration-fast/base/slow`、`--w-ease-out`、`--w-ease-standard`。
   - **Z-Index 层级**：`--w-index-header` (`3`)、`--w-index-popover` (`5`)、`--w-index-fixed-element` (`10`)、`--w-index-overlay` (`15`)（全局浮层约定区间：`900` BackTop -> `1000` Drawer/Modal -> `1500` Popover/Dropdown -> `2000` Message）。

### 3.3 主题、色彩空间与无障碍适配（强制）
- **明暗主题与 `color-scheme`**：根选择器声明 `color-scheme: light`，暗黑选择器（`:root.dark, :root[data-theme='dark'], :host-context(.dark), :host-context([data-theme='dark'])`）声明 `color-scheme: dark` 并覆盖语义 Token；应用 HTML 模板 `<head>` 必须包含 `<meta name="color-scheme" content="light dark" />`。
- **强制高对比度（Forced Colors）**：`_root.scss` 与交互组件在 `@media (forced-colors: active)` 下回退至系统颜色关键字（`Canvas`、`CanvasText`、`ButtonBorder`、`Highlight`），确保 Windows 高对比度模式可用。
- **Shadow DOM 兼容性红线（关键）**：文档站点 `VuePreview` 使用 **Shadow DOM** 隔离预览样式。声明全局或组件级 CSS 变量时，**必须使用 `:root, :host { ... }`**，禁止仅写 `:root { ... }`；所有组件样式**必须在组件 `.vue` 文件内通过 `<style lang="scss" src="./<name>.scss" />` 引入**，确保统一打包进 `w-design-vue/dist/index.css` 与各组件独立样式目录。

### 3.4 圆角规范、边界溢出、小屏幕适配与明暗主题核验红线（强制）
所有新增或重构组件在交付前必须完成以下四项核验：
1. **浅色 / 暗黑主题双态核验**：
   - 严禁硬编码背景、边框或文字色（如 `#ffffff`、`#0f172a`、`#e2e8f0`、`#c8c8c8`）；必须使用 `--w-bg-color`、`--w-bg-elevated`、`--w-text-color`、`--w-text-secondary`、`--w-border-color`、`--w-border-color-hover`、`--w-fill-light`、`--w-hover-bg` 等语义令牌。
   - 实心激活态（如默认色标签、按钮）若使用高对比文字，必须通过独立反色变量（如 `--w-tabs-active-text: var(--w-bg-color, #ffffff)`）保证暗黑模式下文字清晰可读，避免出现“白字白底”。
2. **统一圆角尺寸体系**：
   - 表单录入与触发器（`WInput`、`WTextarea`、`WSelect`、`WDatePicker`、`WTimePicker`、`WInputNumber`）默认采用 `--w-radius-large` (`14px`)，并按需提供 `radius`（`none | sm | md | lg | full`）变体。
   - 浮层面板、卡片与下拉菜单（`WPopover`、`WDropdown`、`WCard`、`WTabs`）采用 `--w-radius-medium` (`12px`) 或 `--w-radius-large` (`14px`)；内部选项、微按钮与快捷键标签采用 `--w-radius-small` (`8px`) 或 `--w-radius-tiny` (`4px`)；胶囊控件与日期格采用 `--w-radius-full` (`9999px`)。
3. **边界定位、裁切与溢出处理**：
   - 浮层类组件（`WPopover`、`WTooltip`、`WPopconfirm`、`WDatePicker`、`WTimePicker`）统一采用视口坐标定位（`position: fixed`）并基于 `offsetWidth`/`offsetHeight` 测量尺寸，避免 `Teleport to="body"` 后拉长文档触发异常滚动条；当目标方向空间不足时自动翻转至剩余空间更大的一侧，并在贴边钳制后同步计算 `--w-arrow-x` / `--w-arrow-y`（及 `--w-arrow-start` / `--w-arrow-end`），确保角标始终指向触发元素中心。
   - 滑块、步进器等复合组件（`WSlider`、`WInputNumber`）的滑块圆点、刻度线、标记点与步进按钮必须与轨道处于同一坐标系，或在弹性列布局中使用 `width: fit-content` 与对称内边距（如 `padding-inline: calc(var(--w-slider-thumb-size) / 2)`），严禁在 `min`/`max` 边界发生半圆裁切或按钮溢出；首尾标记标签须设置 `white-space: nowrap` 与 `is-start` / `is-end` 贴边对齐。
   - 下拉菜单内部禁止使用负外边距抵消父容器内边距，避免在 `overflow-y: auto` 滚动容器中诱发横纵双滚动条。
4. **小屏幕与响应式适配**：
   - 所有弹层、选择器面板、抽屉与对话框必须声明 `max-width: calc(100vw - 16px)` 与合理的视口安全 `max-height`，确保在 `320px~640px` 窄屏下不横向溢出视口。
   - 窄屏下标签栏、操作栏与表单布局须支持平滑横向滚动（`scrollbar-width: none`）或自动折行，并预留足够的垂直空间防止标记标签与相邻元素重叠。

---

## 4. 标准组件目录结构与注册流程

### 4.1 标准目录结构
```text
packages/components/<component-name>/
├── src/
│   ├── interface.ts          # Props、Emits、Context InjectionKey 与 TS 类型导出
│   ├── <component-name>.vue  # 组件视图与逻辑（<script setup lang="ts">）
│   └── <component-name>.scss # 组件 BEM 样式
└── index.ts                  # withInstall 封装、默认导出与类型重导出
```

### 4.2 新增组件四步必做清单（缺一不可）
1. **组件实现**：在 `packages/components/<name>/` 按标准结构实现组件，确保 `defineOptions({ name: 'W...' })` 正确。
2. **集中导出**：在 `packages/components/index.ts` 中 `export * from './<name>'`（注意避免同名 `interface` 冲突）。
3. **全局注册**：在 `packages/design-vue/components.ts` 导入并加入默认导出数组，确保 `app.use(WDesignVue)` 自动注册。
4. **文档与单测**：
   - 在 `docs/docs/components/<name>.md` 编写交互示例（`vue preview`）与完整的 `Props` / `Events` / `Slots` API 表格。
   - 在 `docs/.vitepress/config.ts` 的 `sidebar['/components/']` 中添加导航链接。
   - 在 `packages/design-vue/__tests__/components.spec.ts` 中补充注册与 SSR 渲染断言。

---

## 5. Vue 3、TypeScript 与现代 Web 编码规范

### 5.1 Vue 3 & TS 规范
- **严禁 Vue 2 遗留 API**：禁止 `$listeners`、`this.$props`、`$set`、旧版过渡类名（必须使用 `*-enter-from` / `*-leave-from`）。
- **严禁直接修改 Props**：禁止 `vue/no-mutating-props`，统一通过 `emit('update:...', next)` 或本地受控状态派生。
- **纯函数 Computed**：`computed` 内禁止产生 DOM 副作用或状态写入（`vue/no-side-effects-in-computed-properties`），且所有分支必须有显式返回值。
- **类型导入**：纯类型引入必须使用 `import type` 或内联 `type` 修饰符。
- **日志规范**：生产代码中禁止 `console.log`，仅允许 `console.warn` / `console.error` / `console.info`（Demo 回调统一使用 `console.info`）。

### 5.2 SSR 安全规范（强制）
所有组件必须支持 VitePress / Nuxt 等 SSR 环境渲染，**严禁在 `setup()` 顶层直接访问 `window`、`document`、`navigator`**：
- 浏览器事件绑定与 DOM 查询必须放在 `onMounted` 中，或显式判断 `if (typeof window !== 'undefined')` / `if (typeof document !== 'undefined')`。
- `<Teleport>` 目标在 SSR 测试中通过 `ssrContext.teleports` 验证，组件内部不得假设宿主节点立即可用。

### 5.3 无障碍（ARIA）与现代 Web 最佳实践
- **语义化角色与状态**：
  - 弹窗/抽屉/气泡卡片：`role="dialog"`、`aria-modal="true"`（模态时）、`aria-label` / `aria-labelledby`、`Escape` 关闭。
  - 警告/动态提示：`role="alert"` 或 `role="status"` + `aria-live="polite"`。
  - 开关：`role="switch"` + `:aria-checked`。
  - 评分：`role="radiogroup"` + `role="radio"` + 方向键步进。
  - 树形控件：`role="tree"` + `role="treeitem"` + `aria-expanded` + `aria-selected`。
  - 加载占位：`aria-busy="true"`。
- **滚动链隔离**：抽屉、弹窗及其遮罩层必须设置 `overscroll-behavior: contain`（遮罩层配合 `overflow: hidden`），禁止通过修改 `body` `overflow: hidden` 锁死页面滚动。
- **固有尺寸动画**：展开/收起类动画优先使用 `interpolate-size: allow-keywords` + `block-size: auto`，并保留 `@supports not (interpolate-size: allow-keywords)` 回退。
- **减动效尊重**：所有 CSS 过渡与关键帧动画必须包含 `@media (prefers-reduced-motion: reduce)` 降级规则；JS 平滑滚动需检测 `matchMedia('(prefers-reduced-motion: reduce)').matches`。

---

## 6. 文档与构建同步规范

- **`vue preview` 单块约束**：每个 ```` ```vue preview ```` 代码块是一个独立 SFC，**只能包含一个 `<script setup lang="ts">` 标签**，禁止拆分多个 `<script setup>`。
- **产物同步**：每次修改或新增组件后，必须重新构建 `packages/design-vue`（标准产出 `es/components/<name>/index.js`、扁平化 `es/components/<name>/index.d.ts` 及 `es/components/<name>/style/index.css`）并同步静态资源到文档站点：
  1. 构建组件库：`cd packages/design-vue && vite build -c vite.config.ts && vite build -c vite.config.esm-browser.ts`
  2. 同步文档静态库：`cp -r packages/design-vue/dist/* docs/.vitepress/public/lib/`
  3. 校验文档构建：`cd docs && vitepress build`

---

## 7. 质量门禁命令（交付前必跑）

| 检查项 | 命令 | 合格标准 |
|---|---|---|
| 代码规范 | `./node_modules/.bin/eslint packages/components packages/design-vue packages/hooks packages/utils packages/constants packages/eslint-config vitest.config.ts` | **0 errors, 0 warnings** |
| 单元测试 | `./node_modules/.bin/vitest run` | **100% 通过，无跳过** |
| 库构建 | `cd packages/design-vue && ./node_modules/.bin/vite build -c vite.config.ts && ./node_modules/.bin/vite build -c vite.config.esm-browser.ts` | ES/CJS/UMD/d.ts/CSS 全部成功 |
| 文档构建 | `cd docs && ./node_modules/.bin/vitepress build` | 无编译或 SSR 错误 |
| Git 提交 | Conventional Commits（`feat` / `fix` / `refactor` / `docs` / `test` / `chore`） | 通过 commitlint 与 lint-staged |

---

## 8. 组件库当前清单

### 已完成（56+ 组件模块）
- **基础与布局**：`button`, `icon`, `badge`, `avatar`, `avatar-group`, `chip`, `divider`, `space`, `layout`, `container`, `header`, `aside`, `main`, `footer`, `grid`, `grid-item`, `card`, `collapse`, `collapse-item`, `scroll-shadow`
- **表单录入**：`form`, `input`, `input-number`, `input-password`, `input-search`, `input-mask`, `textarea`, `checkbox`, `radio`, `switch`, `select`, `slider`, `rate`, `uploader`
- **反馈与浮层**：`alert`, `message`, `modal`, `drawer`, `popover`, `popconfirm`, `tooltip`, `progress`, `spinner`, `skeleton`, `empty`, `result`, `details`
- **导航与数据展示**：`menu`, `dropdown`, `breadcrumb`, `breadcrumb-item`, `steps`, `pagination`, `back-top`, `table`, `tabs`, `tree`, `descriptions`, `timeline`, `image`, `keyboard`, `guide`, `preview`

### 后续演进路线
- **高级表单**：`date-picker`、`time-picker`、`cascader`、`color-picker`、`transfer`
- **高级反馈与展示**：`notification`、`anchor`、`statistic`、`carousel`
