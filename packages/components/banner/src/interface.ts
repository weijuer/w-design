export type BannerType = 'primary' | 'info' | 'success' | 'warning' | 'danger'

export interface BannerProps {
  /** Banner title */
  title?: string
  /** Optional description */
  description?: string
  /** Visual semantic type */
  type?: BannerType
  /** Optional icon name */
  icon?: string
  /** Whether the banner can be dismissed */
  closable?: boolean
  /** Sticky at top */
  sticky?: boolean
  /** Enable Liquid Glass surface */
  glass?: boolean
}
