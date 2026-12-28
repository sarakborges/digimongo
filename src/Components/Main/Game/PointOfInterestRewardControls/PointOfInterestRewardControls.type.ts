export type PointOfInterestRewardControlsProps = {
  isSaving: boolean
  saveError: string | null
  isAvailable: boolean
  cooldownRemainingMs: number
  remainingTime: string
  handleCollectReward: () => Promise<void>
  handleRetry: () => Promise<void>
}
