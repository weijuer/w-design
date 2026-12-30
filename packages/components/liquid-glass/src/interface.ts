import type { ExtractPropTypes, PropType } from 'vue'

export type LiquidGlassMode = 'css' | 'refraction' | 'webgl'

export const liquidGlassFilterProps = {
  id: {
    type: String,
    default: 'w-liquid-glass-refraction'
  },
  scale: {
    type: Number,
    default: 18
  },
  frequency: {
    type: Number,
    default: 0.014
  },
  blur: {
    type: Number,
    default: 0.6
  }
} as const

export const liquidGlassSurfaceProps = {
  mode: {
    type: String as PropType<LiquidGlassMode>,
    default: 'refraction'
  },
  interactive: {
    type: Boolean,
    default: true
  },
  elevated: {
    type: Boolean,
    default: false
  },
  radius: {
    type: [String, Number] as PropType<string | number>,
    default: '16px'
  },
  refractionScale: {
    type: Number,
    default: 18
  },
  dispersion: {
    type: Number,
    default: 0.015
  },
  tag: {
    type: String,
    default: 'div'
  }
} as const

export type LiquidGlassFilterProps = ExtractPropTypes<typeof liquidGlassFilterProps>
export type LiquidGlassSurfaceProps = ExtractPropTypes<typeof liquidGlassSurfaceProps>
