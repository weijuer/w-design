import type { ExtractPropTypes } from 'vue'

export const settingCardProps = {
  title: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  },
  badge: {
    type: String,
    default: ''
  },
  switchable: Boolean,
  modelValue: Boolean,
  disabled: Boolean,
  glass: {
    type: Boolean,
    default: true
  }
}

export const settingCardEmits = {
  'update:modelValue': (val: boolean) => typeof val === 'boolean',
  change: (val: boolean) => typeof val === 'boolean'
}

export type SettingCardProps = ExtractPropTypes<typeof settingCardProps>
