export type GameTabOption<Value extends string> = {
  value: Value
  label: string
  subtitle?: string
  onSelect?: (tab: Value) => void
}

export type GameTabsProps<Value extends string> = {
  activeTab: Value
  tabs: GameTabOption<Value>[]
  ariaLabel?: string
  size?: 'default' | 'small'
  onChange: (tab: Value) => void
}
