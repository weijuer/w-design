import { ref } from 'vue'
import { useEventListener } from '../useEventListener'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  useEventListener(document, 'pointermove', (e: any) => {
    x.value = e.pageX
    y.value = e.pageY
  })

  return { x, y }
}
