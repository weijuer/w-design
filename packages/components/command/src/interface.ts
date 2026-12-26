export interface CommandItem {
  id: string
  title: string
  desc?: string
  group?: string
  tag?: string
  shortcut?: string
  icon?: string
  disabled?: boolean
  [key: string]: unknown
}

export interface CommandProps {
  /** Controls visibility via v-model */
  modelValue: boolean
  /** Command items list */
  items: CommandItem[]
  /** Search input placeholder */
  placeholder?: string
  /** Empty state text */
  emptyText?: string
  /** Dialog width */
  width?: string | number
  /** Enable Liquid Glass surface */
  glass?: boolean
}
