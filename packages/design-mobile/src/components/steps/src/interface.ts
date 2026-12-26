import type { ExtractPropTypes, InjectionKey, PropType, Ref } from 'vue'

export interface MobileStepsContext {
  active: Ref<number>
  direction: Ref<'horizontal' | 'vertical'>
  activeColor: Ref<string>
  inactiveColor: Ref<string>
  register: (uid: number) => void
  unregister: (uid: number) => void
  getIndex: (uid: number) => number
}

export const MOBILE_STEPS_KEY: InjectionKey<MobileStepsContext> = Symbol('WmSteps')

export const wmStepsProps = {
  active: {
    type: [Number, String],
    default: 0
  },
  direction: {
    type: String as PropType<'horizontal' | 'vertical'>,
    default: 'horizontal'
  },
  activeColor: {
    type: String,
    default: 'var(--color-primary, #4827ec)'
  },
  inactiveColor: {
    type: String,
    default: 'var(--w-text-secondary, #969799)'
  }
}

export const wmStepsEmits = {
  clickStep: (index: number) => typeof index === 'number'
}

export type WmStepsProps = ExtractPropTypes<typeof wmStepsProps>
