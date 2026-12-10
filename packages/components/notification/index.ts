import type { App } from 'vue'
import { withInstall } from '@w-design/utils'
import Notification from './src/notification.vue'
import { notification } from './src/method'

export const WNotification = withInstall(Notification)

const originalInstall = WNotification.install!
WNotification.install = (app: App) => {
  originalInstall(app)
  app.config.globalProperties.$notify = notification
}

export { notification }
export default WNotification
export * from './src/interface'
