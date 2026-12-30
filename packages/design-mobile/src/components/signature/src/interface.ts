import type { ExtractPropTypes, PropType } from 'vue'

export const wmSignatureProps = {
  type: {
    type: String as PropType<'png' | 'jpg' | 'webp'>,
    default: 'png'
  },
  penColor: {
    type: String,
    default: ''
  },
  lineWidth: {
    type: Number,
    default: 3
  },
  backgroundColor: {
    type: String,
    default: ''
  },
  clearText: {
    type: String,
    default: '清空'
  },
  confirmText: {
    type: String,
    default: '确认签名'
  },
  placeholder: {
    type: String,
    default: '请在此区域手写签名'
  },
  height: {
    type: [Number, String] as PropType<number | string>,
    default: 180
  },
  glass: {
    type: Boolean,
    default: true
  }
} as const

export const wmSignatureEmits = {
  start: () => true,
  end: () => true,
  signing: () => true,
  clear: () => true,
  submit: (_data: { image: string; canvas: HTMLCanvasElement | null }) => true
}

export type WmSignatureProps = ExtractPropTypes<typeof wmSignatureProps>
export type WmSignatureEmits = typeof wmSignatureEmits
