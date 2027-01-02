export type TabOption<Value extends string> = {
  value: Value
  label: string
  subtitle?: string
  onSelect?: (tab: Value) => void
}

export type TabBarProps<Value extends string> = {
  activeTab: Value
  tabs: TabOption<Value>[]
  ariaLabel?: string
  size?: 'default' | 'small'
  onChange: (tab: Value) => void
}
