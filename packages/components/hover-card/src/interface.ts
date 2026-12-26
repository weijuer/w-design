export type HoverCardPlacement = 'top' | 'bottom' | 'left' | 'right'

export interface HoverCardProps {
  /** Card placement relative to trigger */
  placement?: HoverCardPlacement
  /** Open delay in ms */
  openDelay?: number
  /** Close delay in ms */
  closeDelay?: number
  /** Card width */
  width?: string | number
  /** Show curved arrow */
  showArrow?: boolean
  /** Enable Liquid Glass surface */
  glass?: boolean
}
