import { useCallback, useEffect, useState } from 'react'

import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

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
  const hasActiveWorldInteraction = useWorldInteractionStore(
    (state) =>
      Boolean(
        state.selectedEncounter ||
          state.selectedPointOfInterest ||
          state.selectedDungeon
      )
  )

  useEffect(
    () => () => {
      navigation.reset()
      useWorldInteractionStore.getState().reset()
    },
    [navigation.reset]
  )

  const handleLoadingFinished = useCallback(() => {
    setLoadingFinished(true)
  }, [])

  const isMapActive =
    world.map.mapReady &&
    loadingFinished &&
    navigation.activeGameScreen === 'map' &&
    !hasActiveWorldInteraction &&
    !world.capture.lastCapturedDigimon

  return {
    location,
    cloudSession,
    player,
    world,
    loadingFinished,
    handleLoadingFinished,
    isMapActive
  }
}
