import type { App } from 'vue'
import { withInstall } from '@w-design/utils'
import Message from './src/message.vue'
import { message } from './src/method'

export const WMessage = withInstall(Message)

const originalInstall = WMessage.install!
WMessage.install = (app: App) => {
  originalInstall(app)
  app.config.globalProperties.$message = message
}

export { message }
export default WMessage
export * from './src/interface'
