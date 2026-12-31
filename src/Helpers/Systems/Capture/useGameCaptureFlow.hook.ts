import { useCallback } from 'react'

import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import { useGameCaptureSuccess } from './useGameCaptureSuccess.hook'

type UseGameCaptureFlowProps = {
  removeEncounter: (encounterId: string) => Promise<boolean>
}

export function useGameCaptureFlow({
  removeEncounter,
}: UseGameCaptureFlowProps) {
  const handleReturnToMap = useGameNavigationStore(
    (state) => state.handleReturnToMap
  )
  const triggerTransition = useGameNavigationStore(
    (state) => state.triggerTransition
  )
  const selectDigimon = useDigimonCollectionStore((state) => state.selectDigimon)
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

  const handleViewCapturedDigimon = useCallback(() => {
    if (!lastCapturedDigimon) return

    selectDigimon(lastCapturedDigimon.id)
    openDetails('map')
    clearLastCapture()
  }, [clearLastCapture, lastCapturedDigimon, openDetails, selectDigimon])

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
