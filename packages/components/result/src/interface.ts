import type { ExtractPropTypes, PropType } from 'vue'

export type ResultStatus = 'success' | 'warning' | 'info' | 'error' | '404' | '403' | '500'

export const resultProps = {
  status: {
    type: String as PropType<ResultStatus>,
    default: 'info',
    validator(value: string) {
      return ['success', 'warning', 'info', 'error', '404', '403', '500'].includes(value)
    }
  },
  title: {
    type: String,
    default: ''
  },
  subTitle: {
    type: String,
    default: ''
  }
} as const

export type ResultProps = ExtractPropTypes<typeof resultProps>
