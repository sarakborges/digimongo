import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import type { Coordinates, SpawnPlayerState } from '../../../Types'
import { getDistanceInMeters } from '../../Geo'
import {
  getActiveEncounters,
  persistSpawnPlayerState,
  readSpawnPlayerState
} from '../../Spawns'
import { mergeSpawnInstancesIntoPlayerState } from '../../Spawns/mergeSpawnInstancesIntoPlayerState.helper'
import {
  getPlayerCloudState,
  subscribePlayerCloudState,
  updatePlayerCloudSection
} from '../PlayerCloud/playerCloudStore.helper'
import { fetchNearbySpawnInstances } from './fetchNearbySpawnInstances.helper'

import {
  SPAWN_QUERY_MAX_AGE_MS,
  SPAWN_QUERY_MIN_INTERVAL_MS,
  SPAWN_QUERY_MIN_MOVEMENT_METERS,
  SPAWN_RADIUS_METERS,
  SPAWN_REFRESH_INTERVAL_MS
} from '../../../Constants/Game.constants'

type UseSpawnTokensProps = {
  position: Coordinates | null
}

type LastSpawnRequest = {
  position: Coordinates
  requestedAt: number
}

export function useSpawnTokens({ position }: UseSpawnTokensProps) {
  const [playerState, setPlayerState] =
    useState<SpawnPlayerState>(readSpawnPlayerState)
  const [currentTime, setCurrentTime] = useState(() => Date.now())
  const currentPositionRef = useRef(position)
  const lastRequestRef = useRef<LastSpawnRequest | null>(null)
  const requestControllerRef = useRef<AbortController | null>(null)

  currentPositionRef.current = position

  useEffect(
    () =>
      subscribePlayerCloudState(() => setPlayerState(readSpawnPlayerState())),
    []
  )

  useEffect(() => {
    persistSpawnPlayerState(playerState)

    if (getPlayerCloudState()) {
      void updatePlayerCloudSection('spawnState', playerState).catch(
        (error) => {
          console.error('Could not synchronize player spawn state.', error)
        }
      )
    }
  }, [playerState])

  useEffect(() => {
    const interval = window.setInterval(
      () => setCurrentTime(Date.now()),
      SPAWN_REFRESH_INTERVAL_MS
    )

    return () => window.clearInterval(interval)
  }, [])

  const requestSpawnInstances = useCallback(
    async (center: Coordinates, force = false) => {
      const now = Date.now()
      const lastRequest = lastRequestRef.current

      if (lastRequest && !force) {
        const elapsed = now - lastRequest.requestedAt
        const distance = getDistanceInMeters(lastRequest.position, center)

        if (
          elapsed < SPAWN_QUERY_MIN_INTERVAL_MS ||
          (distance < SPAWN_QUERY_MIN_MOVEMENT_METERS &&
            elapsed < SPAWN_QUERY_MAX_AGE_MS)
        ) {
          return
        }
      }

      requestControllerRef.current?.abort()
      const controller = new AbortController()
      requestControllerRef.current = controller
      lastRequestRef.current = { position: center, requestedAt: now }

      try {
        const instances = await fetchNearbySpawnInstances(
          center,
          controller.signal
        )

        setPlayerState((currentState) =>
          mergeSpawnInstancesIntoPlayerState(
            currentState,
            instances,
            Date.now()
          )
        )
      } catch (error) {
        if (!(error instanceof DOMException && error.name === 'AbortError')) {
          lastRequestRef.current = null
          console.error('Could not load nearby Digimon spawns.', error)
        }
      } finally {
        if (requestControllerRef.current === controller) {
          requestControllerRef.current = null
        }
      }
    },
    []
  )

  useEffect(() => {
    if (position) {
      void requestSpawnInstances(position)
    }
  }, [position, requestSpawnInstances])

  useEffect(() => {
    const interval = window.setInterval(() => {
      const currentPosition = currentPositionRef.current

      if (currentPosition) {
        void requestSpawnInstances(currentPosition)
      }
    }, SPAWN_REFRESH_INTERVAL_MS)

    return () => {
      window.clearInterval(interval)
      requestControllerRef.current?.abort()
    }
  }, [requestSpawnInstances])

  const allActiveTokens = useMemo(
    () => getActiveEncounters(playerState, currentTime),
    [currentTime, playerState]
  )

  const nearbyTokens = useMemo(
    () =>
      position
        ? allActiveTokens.filter(
            (token) =>
              getDistanceInMeters(position, token) <= SPAWN_RADIUS_METERS
          )
        : [],
    [allActiveTokens, position]
  )

  const removeEncounter = useCallback(
    async (encounterId: string) => {
      const savedEncounter = playerState.encounters[encounterId]

      if (!savedEncounter) return

      const nextState: SpawnPlayerState = {
        encounters: Object.fromEntries(
          Object.entries(playerState.encounters).filter(
            ([id]) => id !== encounterId
          )
        ),
        dismissed: {
          ...playerState.dismissed,
          [encounterId]: savedEncounter.expiresAt
        }
      }

      setPlayerState(nextState)

      if (getPlayerCloudState()) {
        await updatePlayerCloudSection('spawnState', nextState)
      }
    },
    [playerState]
  )

  return { nearbyTokens, removeEncounter }
}
