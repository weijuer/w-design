import { type SetupContext, provide, ref } from 'vue'
import { GIRD_KEY, type GridEmits, type GridProps, type Numeric } from './interface'

export const useGrid = (props: GridProps, _emit: SetupContext<GridEmits>['emit']) => {
  const _ref = ref<HTMLDivElement>()

  const toggle = (_name: Numeric, _expanded: boolean) => {
    // reserved for grid item toggle
  }

  provide(GIRD_KEY, { auto: props.auto, toggle })

  return { _ref, toggle }
}
