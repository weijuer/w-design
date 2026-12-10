export type SparklineType = 'line' | 'area' | 'bar'
export type SparklineColor = 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface SparklineProps {
  /** Data series values */
  data: number[]
  /** Visual variant */
  type?: SparklineType
  /** Semantic color or custom CSS color */
  color?: SparklineColor | string
  /** SVG height in px */
  height?: number
  /** Stroke width in px */
  strokeWidth?: number
  /** Smooth bezier curve for line/area */
  smooth?: boolean
  /** Show interactive hover dot */
  showDot?: boolean
  /** Accessible label */
  ariaLabel?: string
}
