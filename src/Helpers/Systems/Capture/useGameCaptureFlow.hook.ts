import { useCallback } from 'react'

import type { DigimonEncounter } from '../../../Types'
import { useGameCaptureSuccess } from './useGameCaptureSuccess.hook'

type UseGameCaptureFlowProps = {
  removeEncounter: (encounterId: string) => Promise<void>
  onTransition: () => void
  onClearEncounter: () => void
  onViewCapturedDigimon: (digimonId: string) => void
  onReturnToMap: () => void
}

export function useGameCaptureFlow({
  removeEncounter,
  onTransition,
  onClearEncounter,
  onViewCapturedDigimon,
  onReturnToMap
}: UseGameCaptureFlowProps) {
  const captureSuccess = useGameCaptureSuccess({ onClearEncounter })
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
    pendingSpeciesId: captureSuccess.pendingSpeciesId,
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
