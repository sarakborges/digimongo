import type {
  CaptureRewards,
  CaptureSuccessAction,
  DigimonSpecies
} from '@/Types/Index'

export type CaptureSuccessScreenProps = {
  species: DigimonSpecies
  rewards: CaptureRewards
  saveError: string | null
  onRetry: () => void
  onAction: (action: CaptureSuccessAction) => void
}
