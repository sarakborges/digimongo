import {
  type MutableRefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react'

import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import type {
  Coordinates,
  DigimonEncounter,
  SpawnDataset,
  SpawnInstance,
  SpawnPlayerEncounter,
  SpawnPlayerState
} from '../../../Types'

import {
  SPAWN_PRELOAD_RADIUS_METERS,
  SPAWN_RADIUS_METERS,
  SPAWN_REFRESH_INTERVAL_MS
} from '../../../Constants/Game.constants'
import { createPointCollection, getDistanceInMeters } from '../../Geo'
import {
  createSpawnEncounter,
  resolveSpawnInstancesInRadius
} from '../../Spawns'
import { loadSpawnDataset } from './loadSpawnDataset.helper'

const SPAWN_TOKEN_VISIBILITY_TRANSITION_MS = 200

const SPAWN_PLAYER_STATE_KEY = 'digimongo_spawn_player_state'

type UseSpawnTokensProps = {
  position: Coordinates | null
  mapRef: MutableRefObject<MapLibreMap | null>
  mapReady: boolean
  tokensRef: MutableRefObject<DigimonEncounter[]>
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isStoredEncounter(value: unknown): value is SpawnPlayerEncounter {
  if (!isRecord(value) || !isRecord(value.encounter)) {
    return false
  }

  const encounter = value.encounter

  return (
    typeof value.expiresAt === 'number' &&
    Number.isFinite(value.expiresAt) &&
    typeof encounter.id === 'string' &&
    typeof encounter.speciesId === 'string' &&
    typeof encounter.name === 'string' &&
    typeof encounter.level === 'number' &&
    isRecord(encounter.ivs) &&
    typeof encounter.latitude === 'number' &&
    typeof encounter.longitude === 'number' &&
    isRecord(encounter.fastAttack) &&
    isRecord(encounter.chargedAttack)
  )
}

function readSpawnPlayerState(): SpawnPlayerState {
  const emptyState: SpawnPlayerState = { encounters: {}, dismissed: {} }

  if (typeof window === 'undefined') {
    return emptyState
  }

  try {
    const storedValue = window.localStorage.getItem(SPAWN_PLAYER_STATE_KEY)

    if (!storedValue) {
      return emptyState
    }

    const parsedValue: unknown = JSON.parse(storedValue)

    if (!isRecord(parsedValue)) {
      return emptyState
    }

    const encounters: SpawnPlayerState['encounters'] = {}
    const dismissed: SpawnPlayerState['dismissed'] = {}

    if (isRecord(parsedValue.encounters)) {
      Object.entries(parsedValue.encounters).forEach(([id, value]) => {
        if (isStoredEncounter(value)) {
          encounters[id] = value
        }
      })
    }

    if (isRecord(parsedValue.dismissed)) {
      Object.entries(parsedValue.dismissed).forEach(([id, expiresAt]) => {
        if (typeof expiresAt === 'number' && Number.isFinite(expiresAt)) {
          dismissed[id] = expiresAt
        }
      })
    }

    return { encounters, dismissed }
  } catch (error) {
    console.error('Could not read local spawn player state.', error)
    return emptyState
  }
}

function persistSpawnPlayerState(state: SpawnPlayerState) {
  try {
    window.localStorage.setItem(SPAWN_PLAYER_STATE_KEY, JSON.stringify(state))
  } catch (error) {
    console.error('Could not save local spawn player state.', error)
  }
}

function pruneSpawnPlayerState(
  state: SpawnPlayerState,
  currentTime: number
): SpawnPlayerState {
  const encounters = Object.fromEntries(
    Object.entries(state.encounters).filter(
      ([, saved]) => saved.expiresAt > currentTime
    )
  )
  const dismissed = Object.fromEntries(
    Object.entries(state.dismissed).filter(
      ([, expiresAt]) => expiresAt > currentTime
    )
  )

  if (
    Object.keys(encounters).length === Object.keys(state.encounters).length &&
    Object.keys(dismissed).length === Object.keys(state.dismissed).length
  ) {
    return state
  }

  return { encounters, dismissed }
}

function getActiveEncounters(
  instances: SpawnInstance[],
  state: SpawnPlayerState,
  currentTime: number
): DigimonEncounter[] {
  return instances.flatMap((instance) => {
    if ((state.dismissed[instance.id] ?? 0) > currentTime) {
      return []
    }

    const saved = state.encounters[instance.id]

    if (
      !saved ||
      saved.expiresAt !== instance.expiresAt ||
      saved.encounter.speciesId !== instance.speciesId
    ) {
      return []
    }

    return [saved.encounter]
  })
}

export function useSpawnTokens({
  position,
  mapRef,
  mapReady,
  tokensRef
}: UseSpawnTokensProps) {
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
        encounters[instance.id] = {
          encounter,
          expiresAt: instance.expiresAt
        }
        changed = true
      }
    })

    if (changed) {
      setPlayerState({ ...nextState, encounters })
    }
  }, [currentTime, playerState, spawnInstances])

  const allActiveTokens = useMemo(
    () => getActiveEncounters(spawnInstances, playerState, currentTime),
    [currentTime, playerState, spawnInstances]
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

  const displayedTokenSignatureRef = useRef<string | null>(null)
  const displayedTokenMapRef = useRef<MapLibreMap | null>(null)
  const tokenUpdateTimeoutRef = useRef<number | null>(null)
  const tokenAnimationRevisionRef = useRef(0)

  const updateMapTokens = useCallback(
    (tokens: DigimonEncounter[]) => {
      tokensRef.current = tokens
      const map = mapRef.current

      if (!map || !mapReady) {
        return
      }

      if (displayedTokenMapRef.current !== map) {
        displayedTokenMapRef.current = map
        displayedTokenSignatureRef.current = null
        tokenAnimationRevisionRef.current += 1

        if (tokenUpdateTimeoutRef.current !== null) {
          window.clearTimeout(tokenUpdateTimeoutRef.current)
          tokenUpdateTimeoutRef.current = null
        }
      }

      const tokenSignature = tokens
        .map(
          ({ id, speciesId, level, latitude, longitude }) =>
            `${id}:${speciesId}:${level}:${latitude}:${longitude}`
        )
        .sort()
        .join('|')

      if (tokenSignature === displayedTokenSignatureRef.current) {
        return
      }

      const previousSignature = displayedTokenSignatureRef.current
      displayedTokenSignatureRef.current = tokenSignature
      const tokenSource = map.getSource('spawn-tokens') as
        | GeoJSONSource
        | undefined

      if (!tokenSource) {
        return
      }

      if (!map.getLayer('spawn-token-art')) {
        tokenSource.setData(createPointCollection(tokens))
        return
      }

      tokenAnimationRevisionRef.current += 1
      const animationRevision = tokenAnimationRevisionRef.current

      if (tokenUpdateTimeoutRef.current !== null) {
        window.clearTimeout(tokenUpdateTimeoutRef.current)
        tokenUpdateTimeoutRef.current = null
      }

      map.setPaintProperty('spawn-token-art', 'icon-opacity', 0)

      if (previousSignature === null) {
        tokenSource.setData(createPointCollection(tokens))
        window.requestAnimationFrame(() => {
          if (
            mapRef.current === map &&
            tokenAnimationRevisionRef.current === animationRevision
          ) {
            map.setPaintProperty('spawn-token-art', 'icon-opacity', 1)
          }
        })
        return
      }

      tokenUpdateTimeoutRef.current = window.setTimeout(() => {
        tokenUpdateTimeoutRef.current = null

        if (
          mapRef.current !== map ||
          tokenAnimationRevisionRef.current !== animationRevision
        ) {
          return
        }

        const currentSource = map.getSource('spawn-tokens') as
          | GeoJSONSource
          | undefined
        currentSource?.setData(createPointCollection(tokensRef.current))

        window.requestAnimationFrame(() => {
          if (
            mapRef.current === map &&
            tokenAnimationRevisionRef.current === animationRevision
          ) {
            map.setPaintProperty('spawn-token-art', 'icon-opacity', 1)
          }
        })
      }, SPAWN_TOKEN_VISIBILITY_TRANSITION_MS)
    },
    [mapReady, mapRef, tokensRef]
  )

  useEffect(() => {
    updateMapTokens(nearbyTokens)
  }, [nearbyTokens, updateMapTokens])

  useEffect(
    () => () => {
      tokenAnimationRevisionRef.current += 1

      if (tokenUpdateTimeoutRef.current !== null) {
        window.clearTimeout(tokenUpdateTimeoutRef.current)
      }
    },
    []
  )

  const removeEncounter = useCallback(
    (encounterId: string) => {
      const remainingNearbyTokens = tokensRef.current.filter(
        (token) => token.id !== encounterId
      )
      updateMapTokens(remainingNearbyTokens)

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
    },
    [tokensRef, updateMapTokens]
  )

  return { nearbyTokens, removeEncounter }
}
