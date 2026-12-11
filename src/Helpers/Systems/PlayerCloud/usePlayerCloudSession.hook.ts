import { useEffect, useState } from 'react'

import {
  initializePlayerCloudSession,
  subscribePlayerCloudState
} from './playerCloudStore.helper'

export function usePlayerCloudSession() {
  const [isReady, setIsReady] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let isActive = true

    const initialize = async () => {
      try {
        await initializePlayerCloudSession({
          profile: null,
          collection: [],
          digitamas: [],
          spawnState: { encounters: {}, dismissed: {} }
        })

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

  return { isReady, hasError }
}
