import { useCallback, useEffect, useState } from 'react'

import { useGameWorldSession } from './UseGameWorldSession.Hook'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import { getTexts } from '@/Helpers/Language/Index'
import { useGameNotifications } from '@/Helpers/Systems/Notifications/Index'
import { usePlayerLocation } from '@/Helpers/Systems/Player/Index'
import { usePlayerCloudSession } from '@/Helpers/Systems/PlayerCloud/Index'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

export function useGameController() {
  const [loadingFinished, setLoadingFinished] = useState(false)
  const location = usePlayerLocation()
  const cloudSession = usePlayerCloudSession(location.position)
  const resetNavigation = useGameNavigationStore((state) => state.reset)
  const activeGameScreen = useGameNavigationStore(
    (state) => state.activeGameScreen
  )
  const { profile, saveProfile, renamePlayerName } = usePlayerProfile()
  useGameNotifications({ profile })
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

  const handleProfileCreated = useCallback(
    async (name: string) => {
      if (profile) {
        if (!(await renamePlayerName(name))) {
          throw new Error(getTexts('GAME_PLAYER_PROFILE_NAME_SAVE_ERROR'))
        }
        return
      }

      await saveProfile(name)
    },
    [profile, renamePlayerName, saveProfile]
  )

  const isMapActive =
    world.map.mapReady &&
    loadingFinished &&
    activeGameScreen === 'map' &&
    !hasActiveWorldInteraction &&
    !world.capture.hasCaptureResult

  return {
    location,
    cloudSession,
    profile,
    world,
    loadingFinished,
    handleLoadingFinished,
    handleProfileCreated,
    isMapActive
  }
}
