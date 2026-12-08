import { useCallback, useEffect, useMemo, useState } from 'react'

import type {
  Coordinates,
  DigimonEncounter,
  SpawnDataset,
  SpawnPlayerState
} from '../../../Types'
import { getDistanceInMeters } from '../../Geo'
import {
  createSpawnEncounter,
  createStoredSpawnEncounter,
  getActiveEncounters,
  persistSpawnPlayerState,
  pruneSpawnPlayerState,
  readSpawnPlayerState,
  resolveSpawnInstancesInRadius
} from '../../Spawns'
import { loadSpawnDataset } from './loadSpawnDataset.helper'

import {
  SPAWN_PRELOAD_RADIUS_METERS,
  SPAWN_RADIUS_METERS,
  SPAWN_REFRESH_INTERVAL_MS
} from '../../../Constants/Game.constants'

type UseSpawnTokensProps = {
  position: Coordinates | null
}

export function useSpawnTokens({ position }: UseSpawnTokensProps) {
  const [dataset, setDataset] = useState<SpawnDataset | null>(null)
  const [currentTime, setCurrentTime] = useState(() => Date.now())
  const [playerState, setPlayerState] =
    useState<SpawnPlayerState>(readSpawnPlayerState)

  useEffect(() => {
    let isActive = true

    void loadSpawnDataset()
      .then((loadedDataset) => {
        if (isActive) {
          setDataset(loadedDataset)
        }
      })
      .catch((error: unknown) => {
        console.error('Could not load local spawn dataset.', error)
      })

    return () => {
      isActive = false
    }
  }, [])

  useEffect(() => {
    const interval = window.setInterval(
      () => setCurrentTime(Date.now()),
      SPAWN_REFRESH_INTERVAL_MS
    )

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    persistSpawnPlayerState(playerState)
  }, [playerState])

  const spawnInstances = useMemo(() => {
    if (!position || !dataset) {
      return []
    }

    try {
      return resolveSpawnInstancesInRadius({
        spawnPoints: dataset.spawnPoints,
        center: position,
        radiusMeters: SPAWN_PRELOAD_RADIUS_METERS,
        profiles: dataset.profiles,
        pools: dataset.pools,
        modifiers: dataset.modifiers,
        nests: dataset.nests,
        nestPools: dataset.nestPools,
        currentTime
      })
    } catch (error) {
      console.error('Could not resolve local spawn instances.', error)
      return []
    }
  }, [currentTime, dataset, position])

  useEffect(() => {
    const nextState = pruneSpawnPlayerState(playerState, currentTime)
    const encounters = { ...nextState.encounters }
    let changed = nextState !== playerState

    spawnInstances.forEach((instance) => {
      if ((nextState.dismissed[instance.id] ?? 0) > currentTime) {
        return
      }

      const saved = encounters[instance.id]

      if (
        saved &&
        saved.expiresAt === instance.expiresAt &&
        saved.encounter.speciesId === instance.speciesId
      ) {
        return
      }

      const encounter = createSpawnEncounter(instance)

      if (encounter) {
        encounters[instance.id] = createStoredSpawnEncounter(
          encounter,
          instance.expiresAt
        )
        changed = true
      }
    })

    if (changed) {
      setPlayerState({ ...nextState, encounters })
    }
  }, [currentTime, playerState, spawnInstances])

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

  const removeEncounter = useCallback((encounterId: string) => {
    setPlayerState((currentState) => {
      const savedEncounter = currentState.encounters[encounterId]

      if (!savedEncounter) {
        return currentState
      }

      const encounters = { ...currentState.encounters }
      delete encounters[encounterId]

      return {
        encounters,
        dismissed: {
          ...currentState.dismissed,
          [encounterId]: savedEncounter.expiresAt
        }
      }
    })
  }, [])

  return { nearbyTokens, removeEncounter }
}
