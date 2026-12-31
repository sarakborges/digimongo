import { useCallback, useEffect, useState } from 'react'

import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { usePlayerLocation } from '../Player'
import { usePlayerCloudSession } from '../PlayerCloud'
import { useGamePlayerSession } from './useGamePlayerSession.hook'
import { useGameWorldSession } from './useGameWorldSession.hook'

export function useGameController() {
  const [loadingFinished, setLoadingFinished] = useState(false)
  const location = usePlayerLocation()
  const cloudSession = usePlayerCloudSession(location.position)
  const resetNavigation = useGameNavigationStore((state) => state.reset)
  const activeGameScreen = useGameNavigationStore(
    (state) => state.activeGameScreen
  )
  const player = useGamePlayerSession()
  const world = useGameWorldSession({
    profile: cloudSession.isReady ? player.profile.profile : null,
    location,
    initialWorldSnapshot: cloudSession.initialWorldSnapshot,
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
      resetNavigation()
      useWorldInteractionStore.getState().reset()
    },
    [resetNavigation]
  )

  const handleLoadingFinished = useCallback(() => {
    setLoadingFinished(true)
  }, [])

  const isMapActive =
    world.map.mapReady &&
    loadingFinished &&
    activeGameScreen === 'map' &&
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
