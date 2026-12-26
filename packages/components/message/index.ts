import { withInstall } from '@w-design/utils'
import Message from './src/message.vue'
import { message } from './src/method'

export const WMessage = Object.assign(withInstall(Message), message)

const originalInstall = WMessage.install!
WMessage.install = (app => {
  originalInstall(app)
  ;(app.config.globalProperties as Record<string, unknown>).$message = message
}) as typeof WMessage.install

export { message }
export default WMessage
export * from './src/interface'
