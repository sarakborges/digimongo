import { useEffect, useState } from 'react'

import {
  initializePlayerCloudSession,
  refreshPlayerFriendsState,
  subscribePlayerCloudState
} from './playerCloudStore.helper'

import { FRIENDS_UPDATED_EVENT } from '../../../Constants/Friends.constants'

export function usePlayerCloudSession() {
  const [isReady, setIsReady] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let isActive = true

    const initialize = async () => {
      try {
        await initializePlayerCloudSession()

        if (isActive) setIsReady(true)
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
    if (hasError) return

    return subscribePlayerCloudState(() => setIsReady(true))
  }, [hasError])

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

  return { isReady, hasError }
}
