import { withInstall } from '@w-design/utils'
import ChatMessage from './src/chat-message.vue'

export const WChatMessage = withInstall(ChatMessage)
export default WChatMessage

export * from './src/interface'
