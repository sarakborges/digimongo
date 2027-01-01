import type { CaptureRewards, DigimonSpecies } from '@/Types/Index'

export type CaptureSuccessAction = 'view-digimon' | 'return-to-map'

export type CaptureSuccessScreenProps = {
  species: DigimonSpecies
  rewards: CaptureRewards
  saveError: string | null
  onRetry: () => void
  onAction: (action: CaptureSuccessAction) => void
}
