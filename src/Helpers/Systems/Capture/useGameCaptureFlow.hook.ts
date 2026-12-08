import { useCallback } from 'react'

import type { CapturedDigimon, DigimonEncounter } from '../../../Types'
import { useGameCaptureSuccess } from './useGameCaptureSuccess.hook'

type AddDigimonResult = {
  digimon: CapturedDigimon
  persisted: boolean
}

type UseGameCaptureFlowProps = {
  addDigimon: (encounter: DigimonEncounter) => AddDigimonResult
  addCaptureRewards: (
    speciesId: string,
    digitalEnergy: number,
    noErrorsBonus?: number
  ) => boolean
  removeEncounter: (encounterId: string) => void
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

  const handleCaptureFlee = useCallback(
    (encounterId: string) => removeEncounter(encounterId),
    [removeEncounter]
  )
  const handleCaptureExit = useCallback(() => {
    onClearEncounter()
    onTransition()
  }, [onClearEncounter, onTransition])
  const handleViewCapturedDigimon = useCallback(() => {
    if (!captureSuccess.lastCapturedDigimon) return
    onViewCapturedDigimon(captureSuccess.lastCapturedDigimon.id)
    captureSuccess.clearLastCapture()
  }, [captureSuccess, onViewCapturedDigimon])
  const handleSuccessReturn = useCallback(() => {
    captureSuccess.clearLastCapture()
    onReturnToMap()
  }, [captureSuccess, onReturnToMap])

  return {
    lastCapturedDigimon: captureSuccess.lastCapturedDigimon,
    lastCaptureRewards: captureSuccess.lastCaptureRewards,
    captureFlashVisible: captureSuccess.captureFlashVisible,
    handleCaptureSuccess: captureSuccess.handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleViewCapturedDigimon,
    handleSuccessReturn,
    handleCaptureFlashEnd: captureSuccess.handleCaptureFlashEnd
  }
}
