import { useCallback, useState } from 'react'

import { DIGIMON_SPECIES } from '../../../../Constants/Digimon.constants'
import { POINT_OF_INTEREST_COOLDOWN_MS } from '../../../../Constants/Game.constants'
import { usePlayerCollection } from '../Collection'
import { useGameCollection } from '../Collection'
import { usePlayerProfile } from '../Profile'
import { usePlayerDigitamas } from '../Digitamas'
import { useGameNotifications } from '../Notifications'
import { useGameWorld, useGameWorldInteractions } from '../World'
import { useGameCaptureFlow } from '../Capture'
import { useGameNavigation } from '../Navigation'

export function useGameController() {
  const [loadingFinished, setLoadingFinished] = useState(false)
  const {
    activeGameScreen,
    screenTransitionKey,
    detailsReturnDestination,
    triggerTransition,
    transitionTo,
    openDetails,
    returnFromDetails,
    completeTransition,
    handleOpenMenu,
    handleReturnToMap,
    handleOpenProfile,
    handleOpenCollection,
    handleOpenEncyclopedia,
    handleBackToMenu,
    handleCloseMenu,
    handleCloseProfile
  } = useGameNavigation()

  const {
    profile,
    saveProfile,
    saveDigimonCollectionSort,
    addCaptureRewards,
    collectPointOfInterestReward,
    addSpeciesCode,
    spendTrainingResources
  } = usePlayerProfile()
  const {
    collection,
    addDigimon,
    removeDigimon,
    updateDigimonLevel,
    updateDigimonNickname,
    updateDigimonCity
  } = usePlayerCollection()

  const handleAfterDecompose = useCallback(
    () => transitionTo(detailsReturnDestination),
    [detailsReturnDestination, transitionTo]
  )
  const {
    selectedDigimon,
    previousDigimon,
    nextDigimon,
    selectedIndex,
    visibleCount,
    handleVisibleIdsChange,
    handleOpenFromMap,
    handleOpenFromCollection,
    handleRename,
    handleTrain,
    handleNavigate,
    handleDecompose
  } = useGameCollection({
    collection,
    updateDigimonLevel,
    updateDigimonNickname,
    removeDigimon,
    addSpeciesCode,
    spendTrainingResources,
    openDetails,
    onAfterDecompose: handleAfterDecompose
  })

  const { digitamas } = usePlayerDigitamas()
  const {
    gameToasts,
    dismissGameToast,
    levelUpLevel,
    dismissLevelUp
  } = useGameNotifications({ profile, digitamas })

  const {
    selectedEncounter,
    selectedPointOfInterest,
    selectedDungeon,
    handlePointOfInterestSelect,
    handleClosePointOfInterest,
    handleDungeonSelect,
    handleCloseDungeon,
    handleEncounterSelect,
    handleClearEncounter,
    handleCollectPointOfInterestReward
  } = useGameWorldInteractions({
    profile,
    cooldownDurationMs: POINT_OF_INTEREST_COOLDOWN_MS,
    collectPointOfInterestReward,
    onTransition: triggerTransition
  })
  const {
    mapContainerRef,
    mapReady,
    pointsOfInterestReady,
    position,
    error,
    retryLocation,
    removeEncounter,
    handleJoystickInput
  } = useGameWorld({
    profile,
    onEncounterSelect: handleEncounterSelect,
    onPointOfInterestSelect: handlePointOfInterestSelect,
    onDungeonSelect: handleDungeonSelect
  })

  const {
    lastCapturedDigimon,
    lastCaptureRewards,
    captureFlashVisible,
    handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleViewCapturedDigimon,
    handleSuccessReturn,
    handleCaptureFlashEnd
  } = useGameCaptureFlow({
    addDigimon,
    addCaptureRewards,
    removeEncounter,
    updateDigimonCity,
    onTransition: triggerTransition,
    onClearEncounter: handleClearEncounter,
    onViewCapturedDigimon: handleOpenFromMap,
    onReturnToMap: handleReturnToMap
  })

  const selectedSpecies = selectedEncounter
    ? DIGIMON_SPECIES[selectedEncounter.speciesId]
    : null
  const capturedSpecies = lastCapturedDigimon
    ? DIGIMON_SPECIES[lastCapturedDigimon.speciesId]
    : null
  const isMapActive =
    mapReady &&
    loadingFinished &&
    activeGameScreen === 'map' &&
    !selectedEncounter &&
    !selectedPointOfInterest &&
    !selectedDungeon &&
    !lastCapturedDigimon

  const handleLoadingFinished = useCallback(() => {
    setLoadingFinished(true)
  }, [])

  return {
    loadingFinished,
    handleLoadingFinished,
    profile,
    saveProfile,
    collection,
    digitamas,
    selectedDigimon,
    previousDigimon,
    nextDigimon,
    selectedIndex,
    visibleCount,
    handleVisibleIdsChange,
    handleOpenFromCollection,
    handleRename,
    handleTrain,
    handleNavigate,
    handleDecompose,
    saveDigimonCollectionSort,
    gameToasts,
    dismissGameToast,
    levelUpLevel,
    dismissLevelUp,
    selectedEncounter,
    selectedPointOfInterest,
    selectedDungeon,
    handleClosePointOfInterest,
    handleCloseDungeon,
    handleCollectPointOfInterestReward,
    mapContainerRef,
    mapReady,
    pointsOfInterestReady,
    position,
    error,
    retryLocation,
    handleJoystickInput,
    lastCapturedDigimon,
    lastCaptureRewards,
    captureFlashVisible,
    handleCaptureSuccess,
    handleCaptureFlee,
    handleCaptureExit,
    handleViewCapturedDigimon,
    handleSuccessReturn,
    handleCaptureFlashEnd,
    selectedSpecies,
    capturedSpecies,
    isMapActive,
    activeGameScreen,
    screenTransitionKey,
    completeTransition,
    handleOpenMenu,
    handleOpenProfile,
    handleOpenCollection,
    handleOpenEncyclopedia,
    handleBackToMenu,
    handleCloseMenu,
    handleCloseProfile,
    returnFromDetails
  }
}
