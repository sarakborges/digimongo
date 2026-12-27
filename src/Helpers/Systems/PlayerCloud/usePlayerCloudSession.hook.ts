import { useEffect, useState } from 'react'

import type { Coordinates, WorldSnapshot } from '../../../Types'
import { initializePlayerCloudSession } from './playerCloudStore.helper'
import { usePlayerCloudState } from './usePlayerCloudState.hook'


export function usePlayerCloudSession(position: Coordinates | null) {
  const [hasError, setHasError] = useState(false)
  const [initialWorldSnapshot, setInitialWorldSnapshot] =
    useState<WorldSnapshot | null>(null)
  const { data: hasCloudState } = usePlayerCloudState(() => true)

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
    initialWorldSnapshot
  }
}
