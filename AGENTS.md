# AGENTS.md — W Design Vue 开发总纲与工程规范手册

本手册为 **W Design Vue** 组件库的唯一权威开发规范（Single Source of Truth）。所有 AI Agent 与开发者在新增、重构或修复任何组件、Hook、工具函数或文档时，必须严格遵循本手册的全部约定，确保组件库在架构、视觉、命名、可访问性与工程质量上保持高度一致。

---

## 1. 仓库架构与包职责总纲

本项目为基于 **pnpm workspace + Vite + Vue 3 + TypeScript + SCSS** 的 Monorepo：

| 包路径 | 包名 | 职责 |
|---|---|---|
| `packages/components` | `@w-design/components` | 核心组件源码实现（每个组件独立目录、类型、样式与入口） |
| `packages/design-vue` | `w-design-vue` | 组件库统一聚合发布包（全量注册 `components.ts`、ES/CJS/UMD/CSS 产物） |
| `packages/hooks` | `@w-design/hooks` | 通用 Vue 3 组合式 Hooks（`useEventListener`、`useDraggable`、`useRelation` 等） |
| `packages/utils` | `@w-design/utils` | 通用工具函数、`withInstall` 安装器、`WDesignVueResolver` 按需解析器 |
| `packages/constants` | `@w-design/constants` | 全局常量与 InjectionKey 约定 |
| `packages/eslint-config` | `@w-design/eslint-config` | 统一 ESLint Flat Config 规则 |
| `docs` | `w-design-docs` | VitePress 文档站点（含 `vue preview` 沙箱实时预览） |
| `play` | `@w-design/play` | 本地组件开发调试 Playground |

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

## 3. 设计令牌与主题色系统（Design Tokens）

所有组件样式**禁止硬编码品牌色或语义色**，必须优先引用 `packages/components/_common/_root.scss` 中定义的 CSS Custom Properties，并提供回退值：

### 3.1 核心主题色与语义色
| Token | 默认值 | 用途 |
|---|---|---|
| `--color-primary` | `#4827ec` | 品牌主色（主按钮、激活态、焦点、进度高亮） |
| `--color-success` | `#52c41a` | 成功态 |
| `--color-warning` | `#faad14` | 警告态 |
| `--color-danger` | `#ff4d4f` | 危险 / 错误态 |
| `--color-info` | `#1890ff` | 信息提示态 |
| `--color-default` | `#b4b4b4` | 默认中性态 |

### 3.2 中性色、圆角、阴影与层级
- **背景与文字**：`--color-bg`、`--color-bg-dark`、`--color-contrast-higher` / `high` / `medium` / `low`、`--w-border-color-default`
- **圆角**：`--w-radius-tiny` (`4px`)、`--w-radius-small` (`8px`)、`--w-radius-medium` (`12px`)、`--w-radius-large` (`14px`)、`--w-radius-full` (`9999px`)
- **阴影**：`--w-shadow`
- **Z-Index 层级**：`--w-index-header` (`3`)、`--w-index-popover` (`5`)、`--w-index-fixed-element` (`10`)、`--w-index-overlay` (`15`)（全局浮层如 `Drawer`/`Modal`/`Popover`/`Message` 使用约定区间：`900` BackTop -> `1000` Drawer/Modal -> `1500` Popover/Dropdown -> `2000` Message）

### 3.3 Shadow DOM 兼容性红线（关键）
文档站点 `VuePreview` 使用 **Shadow DOM** 隔离预览样式。因此：
- 声明全局或组件级 CSS 变量时，**必须使用 `:root, :host { ... }`**，禁止仅写 `:root { ... }`，否则 Shadow DOM 内部组件无法命中变量。
- 所有组件样式**必须在组件 `.vue` 文件内通过 `<style lang="scss" src="./<name>.scss" />` 引入**，确保统一打包进 `w-design-vue/dist/index.css`。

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
- **产物同步**：每次修改或新增组件后，必须重新构建 `packages/design-vue` 并同步静态资源到文档站点：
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
