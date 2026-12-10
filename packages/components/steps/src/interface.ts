import type { ExtractPropTypes, InjectionKey, PropType, Ref } from 'vue'

export type StepStatus = 'wait' | 'process' | 'finish' | 'error'
export type StepsDirection = 'horizontal' | 'vertical'

export const stepsProps = {
  active: {
    type: Number,
    default: 0
  },
  direction: {
    type: String as PropType<StepsDirection>,
    default: 'horizontal',
    validator(value: string) {
      return ['horizontal', 'vertical'].includes(value)
    }
  },
  finishStatus: {
    type: String as PropType<StepStatus>,
    default: 'finish'
  },
  processStatus: {
    type: String as PropType<StepStatus>,
    default: 'process'
  }
} as const

export const stepItemProps = {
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
  status: {
    type: String as PropType<StepStatus | ''>,
    default: ''
  }
} as const

export interface StepsContext {
  active: Ref<number>
  direction: Ref<StepsDirection>
  finishStatus: Ref<StepStatus>
  processStatus: Ref<StepStatus>
  registerStep: () => number
}

export const STEPS_KEY: InjectionKey<StepsContext> = Symbol('WSteps')

export type StepsProps = ExtractPropTypes<typeof stepsProps>
export type StepItemProps = ExtractPropTypes<typeof stepItemProps>
