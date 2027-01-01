export type CaptureRewardsResourceEntry = {
  label: string
  value: string
}

export type CaptureRewardsResourceListProps = {
  entries: CaptureRewardsResourceEntry[]
  patternName?: string
  density?: 'compact' | 'standard'
}
