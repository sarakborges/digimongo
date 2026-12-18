import { useEffect, useState } from 'react'

import type { Coordinates, WorldSnapshot } from '../../../Types'
import {
  initializePlayerCloudSession,
  refreshPlayerFriendsState
} from './playerCloudStore.helper'
import { usePlayerCloudState } from './usePlayerCloudState.hook'

import { FRIENDS_UPDATED_EVENT } from '../../../Constants/Friends.constants'

export function usePlayerCloudSession(position: Coordinates | null) {
  const [hasError, setHasError] = useState(false)
  const [initialWorldSnapshot, setInitialWorldSnapshot] =
    useState<WorldSnapshot | null>(null)
  const { data: cloudState } = usePlayerCloudState()

  useEffect(() => {
    if (!position || cloudState !== undefined || hasError) return

    let isActive = true

    const initialize = async () => {
      try {
        const snapshot = await initializePlayerCloudSession(position)

        if (isActive) {
          setInitialWorldSnapshot(snapshot)
        }
      } catch (error) {
        console.error(
          'Could not initialize the authenticated player session.',
          error
        )
        if (isActive) setHasError(true)
      }
    }

    void initialize()

    return () => {
      isActive = false
    }
  }, [cloudState, hasError, position])

  useEffect(() => {
    const handleFriendsUpdated = () => {
      void refreshPlayerFriendsState().catch((error) => {
        console.error(
          'Could not refresh friends after a realtime update.',
          error
        )
      })
    }

    window.addEventListener(FRIENDS_UPDATED_EVENT, handleFriendsUpdated)

    return () => {
      window.removeEventListener(FRIENDS_UPDATED_EVENT, handleFriendsUpdated)
    }
  }, [])

  return {
    isReady: cloudState !== undefined,
    hasError,
    initialWorldSnapshot
  }
}
