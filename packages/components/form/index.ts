import { withInstall } from '@w-design/utils'
import Form from './src/form.vue'
import FormItem from './src/form-item.vue'

export const WForm = withInstall(Form)
export const WFormItem = withInstall(FormItem)

export default WForm
export * from './src/interface'
