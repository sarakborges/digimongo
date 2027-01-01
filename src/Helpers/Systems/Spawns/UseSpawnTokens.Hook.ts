import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import type { UseSpawnTokensProps } from './UseSpawnTokens.Type'

import type { SpawnInstance, SpawnPlayerState } from '@/Types/Index'

import {
  SPAWN_RADIUS_METERS,
  SPAWN_REFRESH_INTERVAL_MS
} from '@/Constants/Game.Constants'

import { getDistanceInMeters } from '@/Helpers/Geo/Index'
import {
  getActiveEncounters,
  readSpawnPlayerState
} from '@/Helpers/Spawns/Index'
import { mergeSpawnInstancesIntoPlayerState } from '@/Helpers/Spawns/MergeSpawnInstancesIntoPlayerState.Helper'
import {
  performPlayerCloudAction,
  usePlayerCloudState
} from '@/Helpers/Systems/PlayerCloud/Index'

export function useSpawnTokens({ position }: UseSpawnTokensProps) {
  const { data: cloudSpawnState } = usePlayerCloudState(
    (state) => state.spawnState
  )
  const [playerState, setPlayerState] = useState<SpawnPlayerState>(() =>
    readSpawnPlayerState(cloudSpawnState)
  )
  const [currentTime, setCurrentTime] = useState(() => Date.now())
  const playerStateRef = useRef(playerState)

  playerStateRef.current = playerState

  useEffect(() => {
    const remoteState = readSpawnPlayerState(cloudSpawnState)
    setPlayerState((currentState) => ({
      ...remoteState,
      encounters: currentState.encounters
    }))
  }, [cloudSpawnState?.dismissed])

  useEffect(() => {
    const interval = window.setInterval(
      () => setCurrentTime(Date.now()),
      SPAWN_REFRESH_INTERVAL_MS
    )

    return () => window.clearInterval(interval)
  }, [])

  const syncSpawnInstances = useCallback(
    (instances: readonly SpawnInstance[]) => {
      setPlayerState((currentState) =>
        mergeSpawnInstancesIntoPlayerState(currentState, instances, Date.now())
      )
    },
    []
  )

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

  const removeEncounter = useCallback(async (encounterId: string) => {
    const savedEncounter = playerStateRef.current.encounters[encounterId]

    if (!savedEncounter) return true

    try {
      await performPlayerCloudAction('/api/spawns/dismiss', {
        spawnId: encounterId
      })

      setPlayerState((currentState) => {
        const encounters = { ...currentState.encounters }
        delete encounters[encounterId]

        return {
          ...currentState,
          encounters,
          dismissed: {
            ...currentState.dismissed,
            [encounterId]: savedEncounter.expiresAt
          }
        }
      })

      return true
    } catch (error) {
      console.error('Could not persist the dismissed spawn.', error)
      return false
    }
  }, [])

  return { nearbyTokens, removeEncounter, syncSpawnInstances }
}
