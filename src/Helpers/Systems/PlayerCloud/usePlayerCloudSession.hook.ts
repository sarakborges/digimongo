import { useEffect, useState } from 'react'

import {
  initializePlayerCloudSession,
  refreshPlayerFriendsState
} from './playerCloudStore.helper'
import { usePlayerCloudState } from './usePlayerCloudState.hook'

import { FRIENDS_UPDATED_EVENT } from '../../../Constants/Friends.constants'

export function usePlayerCloudSession() {
  const [hasError, setHasError] = useState(false)
  const { data: cloudState } = usePlayerCloudState()

  useEffect(() => {
    let isActive = true

    const initialize = async () => {
      try {
        await initializePlayerCloudSession()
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
  }, [])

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

  return { isReady: cloudState !== undefined, hasError }
}
