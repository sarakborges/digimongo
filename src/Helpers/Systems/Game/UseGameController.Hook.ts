import { useCallback, useEffect, useState } from 'react'

import { useGamePlayerSession } from './UseGamePlayerSession.Hook'
import { useGameWorldSession } from './UseGameWorldSession.Hook'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import { usePlayerLocation } from '@/Helpers/Systems/Player/Index'
import { usePlayerCloudSession } from '@/Helpers/Systems/PlayerCloud/Index'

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
    location,
    initialWorldSnapshot: cloudSession.initialWorldSnapshot
  })
  const hasActiveWorldInteraction = useWorldInteractionStore((state) =>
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
