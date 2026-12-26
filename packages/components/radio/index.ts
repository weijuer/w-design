import Radio from './src/radio.vue'
import RadioGroup from './src/radio-group.vue'
import { withInstall } from '@w-design/utils'

export const WRadio = withInstall(Radio)
export const WRadioGroup = withInstall(RadioGroup)

export default WRadio

export {
  radioProps,
  radioGroupProps,
  radioEmits,
  radioGroupEmits,
  RADIOGROUP_KEY,
  type RadioProps,
  type RadioEmits,
  type RadioGroupProps,
  type RadioGroupEmits,
  type RadioProvide
} from './src/interface'
