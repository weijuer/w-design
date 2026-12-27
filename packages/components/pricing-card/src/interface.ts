import type { ExtractPropTypes, PropType } from 'vue'

export interface PricingFeature {
  text: string
  included?: boolean
}

export const pricingCardProps = {
  title: {
    type: String,
    default: ''
  },
  description: {
    type: String,
    default: ''
  },
  price: {
    type: [String, Number] as PropType<string | number>,
    default: '0'
  },
  currency: {
    type: String,
    default: '¥'
  },
  period: {
    type: String,
    default: '/月'
  },
  badge: {
    type: String,
    default: ''
  },
  featured: Boolean,
  features: {
    type: Array as PropType<Array<string | PricingFeature>>,
    default: () => []
  },
  buttonText: {
    type: String,
    default: '立即订阅'
  },
  glass: {
    type: Boolean,
    default: true
  }
}

export const pricingCardEmits = {
  select: () => true
}

export type PricingCardProps = ExtractPropTypes<typeof pricingCardProps>
