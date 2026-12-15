import { useCallback, useState } from 'react'

import { useGameNavigation } from '../Navigation'
import { usePlayerLocation } from '../Player'
import { usePlayerCloudSession } from '../PlayerCloud'
import { useGamePlayerSession } from './useGamePlayerSession.hook'
import { useGameWorldSession } from './useGameWorldSession.hook'

export function useGameController() {
  const [loadingFinished, setLoadingFinished] = useState(false)
  const location = usePlayerLocation()
  const cloudSession = usePlayerCloudSession(location.position)
  const navigation = useGameNavigation()
  const player = useGamePlayerSession({
    onAfterDecompose: () =>
      navigation.transitionTo(navigation.detailsReturnDestination),
    openDetails: navigation.openDetails
  })
  const world = useGameWorldSession({
    profile: cloudSession.isReady ? player.profile : null,
    location,
    initialWorldSnapshot: cloudSession.initialWorldSnapshot,
    onTransition: navigation.triggerTransition,
    onReturnToMap: navigation.handleReturnToMap,
    onViewCapturedDigimon: player.handleOpenFromMap
  })

  const handleLoadingFinished = useCallback(() => {
    setLoadingFinished(true)
  }, [])

  const isMapActive =
    world.mapReady &&
    loadingFinished &&
    navigation.activeGameScreen === 'map' &&
    !world.selectedEncounter &&
    !world.selectedPointOfInterest &&
    !world.selectedDungeon &&
    !world.lastCapturedDigimon

  return {
    ...navigation,
    ...player,
    ...world,
    loadingFinished,
    playerSessionReady: cloudSession.isReady,
    playerSessionError: cloudSession.hasError,
    locationReady: location.position !== null,
    locationError: location.error,
    retryLocation: location.retryLocation,
    handleLoadingFinished,
    isMapActive
  }
}
