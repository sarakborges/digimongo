import type { CaptureRewards, DigimonSpecies } from '../../../../Types'

export type CaptureSuccessScreenProps = {
  species: DigimonSpecies
  rewards: CaptureRewards
  saveError: string | null
  onRetry: () => void
  onViewDigimon: () => void
  onReturnToMap: () => void
}
