import { useCallback } from 'react'

import type {
  CapturedDigimon,
  DigimonEncounter,
  DigimonSpecies
} from '../../../Types'
import { useGameCaptureSuccess } from './useGameCaptureSuccess.hook'

type AddDigimonResult = {
  digimon: CapturedDigimon
  persisted: boolean
}

type AddCaptureRewards = (
  speciesId: string,
  digitalEnergy: number,
  noErrorsBonus?: number,
  codeFragmentReward?: number,
  fields?: string[],
  attribute?: DigimonSpecies['attribute'],
  patternDropChance?: number
) => {
  patternDiscovered: boolean
  firstSpeciesBonus: number
  dailyBonus: number
} | null

type UseGameCaptureFlowProps = {
  addDigimon: (encounter: DigimonEncounter) => AddDigimonResult
  addCaptureRewards: AddCaptureRewards
  removeEncounter: (encounterId: string) => Promise<void>
  updateDigimonCity: (digimonId: string, city: string) => boolean
  onTransition: () => void
  onClearEncounter: () => void
  onViewCapturedDigimon: (digimonId: string) => void
  onReturnToMap: () => void
}

export function useGameCaptureFlow({
  addDigimon,
  addCaptureRewards,
  removeEncounter,
  updateDigimonCity,
  onTransition,
  onClearEncounter,
  onViewCapturedDigimon,
  onReturnToMap
}: UseGameCaptureFlowProps) {
  const captureSuccess = useGameCaptureSuccess({
    addDigimon,
    addCaptureRewards,
    removeEncounter,
    updateDigimonCity,
    onClearEncounter
  })

  const { lastCapturedDigimon, clearLastCapture } = captureSuccess

  const handleCaptureFlee = useCallback(
    (encounterId: string) => removeEncounter(encounterId),
    [removeEncounter]
  )

  const handleCaptureExit = useCallback(() => {
    onClearEncounter()
    onTransition()
  }, [onClearEncounter, onTransition])

  const handleViewCapturedDigimon = useCallback(() => {
    if (!lastCapturedDigimon) return

    onViewCapturedDigimon(lastCapturedDigimon.id)
    clearLastCapture()
  }, [clearLastCapture, lastCapturedDigimon, onViewCapturedDigimon])

  const handleSuccessReturn = useCallback(() => {
    clearLastCapture()
    onReturnToMap()
  }, [clearLastCapture, onReturnToMap])

  return {
    lastCapturedDigimon,
    lastCaptureRewards: captureSuccess.lastCaptureRewards,
    captureFlashVisible: captureSuccess.captureFlashVisible,
    isSavingCapture: captureSuccess.isSavingCapture,
    captureSaveError: captureSuccess.captureSaveError,
    retryCaptureSave: captureSuccess.retryCaptureSave,
    handleCaptureSuccess: captureSuccess.handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleViewCapturedDigimon,
    handleSuccessReturn,
    handleCaptureFlashEnd: captureSuccess.handleCaptureFlashEnd
  }
}
