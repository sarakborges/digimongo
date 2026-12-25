import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import type {
  Coordinates,
  SpawnInstance,
  SpawnPlayerState
} from '../../../Types'
import { getDistanceInMeters } from '../../Geo'
import { getActiveEncounters, readSpawnPlayerState } from '../../Spawns'
import { mergeSpawnInstancesIntoPlayerState } from '../../Spawns/mergeSpawnInstancesIntoPlayerState.helper'
import {
  usePlayerCloudActionMutation,
  usePlayerCloudState
} from '../PlayerCloud'

import {
  SPAWN_RADIUS_METERS,
  SPAWN_REFRESH_INTERVAL_MS
} from '../../../Constants/Game.constants'

type UseSpawnTokensProps = {
  position: Coordinates | null
}

export function useSpawnTokens({ position }: UseSpawnTokensProps) {
  const { data: cloudSpawnState } = usePlayerCloudState(
    (state) => state.spawnState
  )
  const { mutateAsync: runPlayerAction } = usePlayerCloudActionMutation()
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

  const removeEncounter = useCallback(
    async (encounterId: string) => {
      const savedEncounter = playerStateRef.current.encounters[encounterId]

      if (!savedEncounter) return true

      try {
        await runPlayerAction({
          path: '/api/spawns/dismiss',
          body: { spawnId: encounterId }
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
    },
    [runPlayerAction]
  )

  return { nearbyTokens, removeEncounter, syncSpawnInstances }
}
