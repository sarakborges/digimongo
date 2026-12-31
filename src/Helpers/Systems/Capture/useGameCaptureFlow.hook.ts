import { useCallback } from 'react'

import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { useGameCaptureSuccess } from './useGameCaptureSuccess.hook'

type UseGameCaptureFlowProps = {
  removeEncounter: (encounterId: string) => Promise<boolean>
  onClearEncounter: () => void
  onViewCapturedDigimon: (digimonId: string) => void
}

export function useGameCaptureFlow({
  removeEncounter,
  onClearEncounter,
  onViewCapturedDigimon
}: UseGameCaptureFlowProps) {
  const handleReturnToMap = useGameNavigationStore(
    (state) => state.handleReturnToMap
  )
  const triggerTransition = useGameNavigationStore(
    (state) => state.triggerTransition
  )
  const captureSuccess = useGameCaptureSuccess({ onClearEncounter })
  const { lastCapturedDigimon, clearLastCapture } = captureSuccess

  const handleCaptureFlee = useCallback(
    (encounterId: string) => removeEncounter(encounterId),
    [removeEncounter]
  )

  const handleCaptureExit = useCallback(() => {
    onClearEncounter()
    triggerTransition()
  }, [onClearEncounter, triggerTransition])

  const handleViewCapturedDigimon = useCallback(() => {
    if (!lastCapturedDigimon) return

    onViewCapturedDigimon(lastCapturedDigimon.id)
    clearLastCapture()
  }, [clearLastCapture, lastCapturedDigimon, onViewCapturedDigimon])

  const handleSuccessReturn = useCallback(() => {
    clearLastCapture()
    handleReturnToMap()
  }, [clearLastCapture, handleReturnToMap])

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
