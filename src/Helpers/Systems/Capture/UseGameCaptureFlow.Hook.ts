import { useCallback } from 'react'

import { useGameCaptureSuccess } from './UseGameCaptureSuccess.Hook'
import { useDigimonCollectionStore } from '@/Stores/DigimonCollection.Store'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import type { CaptureSuccessAction } from '@/Types/Index'

type UseGameCaptureFlowProps = {
  removeEncounter: (encounterId: string) => Promise<boolean>
}

export function useGameCaptureFlow({
  removeEncounter
}: UseGameCaptureFlowProps) {
  const handleReturnToMap = useGameNavigationStore(
    (state) => state.handleReturnToMap
  )
  const triggerTransition = useGameNavigationStore(
    (state) => state.triggerTransition
  )
  const selectDigimon = useDigimonCollectionStore(
    (state) => state.selectDigimon
  )
  const openDetails = useGameNavigationStore((state) => state.openDetails)
  const setSelectedEncounter = useWorldInteractionStore(
    (state) => state.setSelectedEncounter
  )
  const captureSuccess = useGameCaptureSuccess()
  const { lastCapturedDigimon, clearLastCapture } = captureSuccess

  const handleCaptureFlee = useCallback(
    (encounterId: string) => removeEncounter(encounterId),
    [removeEncounter]
  )

  const handleCaptureExit = useCallback(() => {
    setSelectedEncounter(null)
    triggerTransition()
  }, [setSelectedEncounter, triggerTransition])

  const handleCaptureSuccessAction = useCallback(
    (action: CaptureSuccessAction) => {
      if (action === 'return-to-map') {
        clearLastCapture()
        handleReturnToMap()
        return
      }

      if (!lastCapturedDigimon) return

      selectDigimon(lastCapturedDigimon.id)
      openDetails('map')
      clearLastCapture()
    },
    [
      clearLastCapture,
      handleReturnToMap,
      lastCapturedDigimon,
      openDetails,
      selectDigimon
    ]
  )

  return {
    hasCaptureResult: Boolean(lastCapturedDigimon),
    pendingSpeciesId: captureSuccess.pendingSpeciesId,
    lastCaptureRewards: captureSuccess.lastCaptureRewards,
    captureFlashVisible: captureSuccess.captureFlashVisible,
    isSavingCapture: captureSuccess.isSavingCapture,
    captureSaveError: captureSuccess.captureSaveError,
    retryCaptureSave: captureSuccess.retryCaptureSave,
    handleCaptureSuccess: captureSuccess.handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleCaptureSuccessAction,
    handleCaptureFlashEnd: captureSuccess.handleCaptureFlashEnd
  }
}
