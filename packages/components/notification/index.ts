import { withInstall } from '@w-design/utils'
import Notification from './src/notification.vue'
import { notification } from './src/method'

export const WNotification = withInstall(Notification)

const originalInstall = WNotification.install!
WNotification.install = (app => {
  originalInstall(app)
  ;(app.config.globalProperties as Record<string, unknown>).$notify = notification
}) as typeof WNotification.install

export { notification }
export default WNotification
export * from './src/interface'
