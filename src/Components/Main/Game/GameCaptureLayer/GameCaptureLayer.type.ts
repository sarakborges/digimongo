import type {
  CaptureRewards,
  DigimonEncounter,
  DigimonSpecies
} from '../../../../Types'

export type GameCaptureLayerProps = {
  encounter: DigimonEncounter | null
  encounterSpecies?: DigimonSpecies
  capturedSpecies?: DigimonSpecies
  rewards: CaptureRewards
  isSavingCapture: boolean
  captureSaveError: string | null
  onCaptureSuccess: (encounter: DigimonEncounter, noErrors: boolean) => void
  onRetryCaptureSave: () => void
  onCaptureFlee: (encounterId: string) => Promise<boolean>
  onCaptureExit: () => void
  onViewDigimon: () => void
  onReturnToMap: () => void
}
