import { useCallback, useEffect, useState } from 'react'

import { initializePlayerCloudSession } from './PlayerCloudStore.Helper'
import { usePlayerCloudState } from './UsePlayerCloudState.Hook'

import type { Coordinates, WorldSnapshot } from '@/Types/Index'

export function usePlayerCloudSession(position: Coordinates | null) {
  const [hasError, setHasError] = useState(false)
  const [initialWorldSnapshot, setInitialWorldSnapshot] =
    useState<WorldSnapshot | null>(null)
  const { data: hasCloudState } = usePlayerCloudState(() => true)
  const retry = useCallback(() => setHasError(false), [])

  useEffect(() => {
    if (!position || hasError) return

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
  }, [hasError, position])

  return {
    isReady: hasCloudState === true,
    hasError,
    initialWorldSnapshot,
    retry
  }
}
