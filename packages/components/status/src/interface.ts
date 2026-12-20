export type StatusType = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface StatusProps {
  /** Semantic status color */
  type?: StatusType
  /** Optional text label next to the dot */
  label?: string
  /** Enable pulsing halo animation */
  pulse?: boolean
  /** Dot size */
  size?: 'small' | 'default' | 'large'
}
