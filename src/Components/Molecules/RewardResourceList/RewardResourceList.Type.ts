export type RewardResourceEntry = {
  label: string
  value: string
}

export type RewardResourceListProps = {
  entries: RewardResourceEntry[]
  density?: 'compact' | 'standard'
}
