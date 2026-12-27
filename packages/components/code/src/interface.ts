import type { ExtractPropTypes, PropType } from 'vue'

export type CodeColor = 'default' | 'primary' | 'success' | 'warning' | 'danger'
export type CodeSize = 'sm' | 'md' | 'lg'

export const codeProps = {
  color: {
    type: String as PropType<CodeColor>,
    default: 'default'
  },
  size: {
    type: String as PropType<CodeSize>,
    default: 'sm'
  },
  radius: {
    type: String as PropType<'sm' | 'md' | 'full'>,
    default: 'sm'
  }
}

export type CodeProps = ExtractPropTypes<typeof codeProps>
