import { useCallback, useEffect, useState } from 'react'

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
    profile: cloudSession.isReady ? player.profile.profile : null,
    location,
    initialWorldSnapshot: cloudSession.initialWorldSnapshot,
    onTransition: navigation.triggerTransition,
    onReturnToMap: navigation.handleReturnToMap,
    onViewCapturedDigimon: player.collection.handleOpenFromMap,
    notifyGameEvent: player.notifications.notifyGameEvent
  })

  useEffect(() => () => navigation.reset(), [navigation.reset])

  const handleLoadingFinished = useCallback(() => {
    setLoadingFinished(true)
  }, [])

  const isMapActive =
    world.map.mapReady &&
    loadingFinished &&
    navigation.activeGameScreen === 'map' &&
    !world.interactions.selectedEncounter &&
    !world.interactions.selectedPointOfInterest &&
    !world.interactions.selectedDungeon &&
    !world.capture.lastCapturedDigimon

  return {
    location,
    cloudSession,
    navigation,
    player,
    world,
    loadingFinished,
    handleLoadingFinished,
    isMapActive
  }
}
