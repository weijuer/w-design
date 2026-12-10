import type { ExtractPropTypes, PropType } from 'vue'

export interface CarouselItem {
  title?: string
  description?: string
  image?: string
  [key: string]: any
}

export const carouselProps = {
  modelValue: {
    type: Number,
    default: 0
  },
  items: {
    type: Array as PropType<CarouselItem[]>,
    default: () => []
  },
  autoplay: {
    type: Boolean,
    default: false
  },
  interval: {
    type: Number,
    default: 3500
  },
  arrows: {
    type: Boolean,
    default: true
  },
  dots: {
    type: Boolean,
    default: true
  },
  height: {
    type: [String, Number],
    default: '220px'
  }
} as const

export const carouselEmits = {
  'update:modelValue': (index: number) => typeof index === 'number',
  change: (index: number) => typeof index === 'number'
}

export type CarouselProps = ExtractPropTypes<typeof carouselProps>
export type CarouselEmits = typeof carouselEmits
