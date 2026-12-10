import type { ExtractPropTypes, PropType } from 'vue'

export type Size = number | 'default' | 'small' | 'medium' | 'large'

export const detailsProps = {
  size: {
    type: [Number, String] as PropType<Size>,
    default: ''
  },
  open: Boolean,
  square: Boolean,
  status: Boolean,
  summary: String
}

export const detailsEmits = ['click', 'toggle']

export type DetailsProps = ExtractPropTypes<typeof detailsProps>
export type DetailsEmits = typeof detailsEmits
