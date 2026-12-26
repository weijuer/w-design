import type { ExtractPropTypes, InjectionKey, PropType, Ref } from 'vue'

export interface MobileRowContext {
  gutter: Ref<number>
}

export const MOBILE_ROW_KEY: InjectionKey<MobileRowContext> = Symbol('WmRow')

export const wmRowProps = {
  gutter: {
    type: [Number, String],
    default: 0
  },
  justify: {
    type: String as PropType<'start' | 'end' | 'center' | 'space-around' | 'space-between'>,
    default: 'start'
  },
  align: {
    type: String as PropType<'top' | 'center' | 'bottom'>,
    default: 'top'
  },
  wrap: {
    type: Boolean,
    default: true
  }
}

export const wmColProps = {
  span: {
    type: [Number, String],
    default: 24
  },
  offset: {
    type: [Number, String],
    default: 0
  }
}

export type WmRowProps = ExtractPropTypes<typeof wmRowProps>
export type WmColProps = ExtractPropTypes<typeof wmColProps>
