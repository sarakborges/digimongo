import { useEffect, useState } from 'react'

import {
  initializePlayerCloudSession,
  subscribePlayerCloudState
} from './playerCloudStore.helper'

import { readPlayerCollection } from '../Collection/readPlayerCollection.helper'
import { readPlayerDigitamas } from '../Digitamas/digitamasStorage.helper'
import { readPlayerProfile } from '../Profile/readPlayerProfile.helper'
import { readSpawnPlayerState } from '../../Spawns/readSpawnPlayerState.helper'

export function usePlayerCloudSession() {
  const [isReady, setIsReady] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    let isActive = true

    const initialize = async () => {
      try {
        await initializePlayerCloudSession({
          profile: readPlayerProfile(),
          collection: readPlayerCollection(),
          digitamas: readPlayerDigitamas(),
          spawnState: readSpawnPlayerState()
        })

        if (isActive) {
          setIsReady(true)
        }
      } catch (error) {
        console.error('Could not initialize the cloud player session.', error)

        if (isActive) {
          setHasError(true)
        }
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
