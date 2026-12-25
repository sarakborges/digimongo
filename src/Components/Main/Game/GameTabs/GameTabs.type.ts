export type GameTabOption<Value extends string> = {
  value: Value
  label: string
  subtitle?: string
}

export type GameTabsProps<Value extends string> = {
  activeTab: Value
  tabs: GameTabOption<Value>[]
  ariaLabel: string
  onChange: (tab: Value) => void
}
