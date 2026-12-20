import { getCurrentInstance } from 'vue'

const APP_ID_KEY = Symbol('w-design:useId')

let fallbackSeed = 0

/**
 * Vue 3.5 `useId` 的兼容实现，保证组件库在 Vue 3.2+ 下可用。
 *
 * 计数器挂在每个 app 的 appContext 上（而非模块级变量），使同一进程内的
 * 多次 SSR 渲染（如 VitePress 多页面构建）都能从 0 开始计数，
 * 与客户端首次水合时的组件创建顺序保持一致。
 */
export const useId = (): string => {
  const instance = getCurrentInstance()

  if (!instance) {
    return `w-${++fallbackSeed}`
  }

  const appContext = instance.appContext as unknown as Partial<Record<symbol, number>>
  appContext[APP_ID_KEY] = (appContext[APP_ID_KEY] ?? 0) + 1

  return `w-${appContext[APP_ID_KEY]}`
}
