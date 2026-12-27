export type DigimonListItem<Value> = {
  key: string | number
  value: Value
  image?: string
  name: string
  description: string
  ariaLabel: string
  group?: string
}

export type DigimonListProps<Value> = {
  items: readonly DigimonListItem<Value>[]
  onSelect: (value: Value) => void
  fill?: boolean
}
