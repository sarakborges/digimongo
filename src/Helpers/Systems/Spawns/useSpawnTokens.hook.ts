import {
  type MutableRefObject,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react'

import type {
  Coordinates,
  DigimonEncounter,
  SpawnDataset,
  SpawnPlayerEncounter,
  SpawnPlayerState
} from '../../../Types'
import { createPointCollection, getDistanceInMeters } from '../../Geo'
import {
  createSpawnEncounter,
  resolveSpawnInstancesInRadius
} from '../../Spawns'
import { loadSpawnDataset } from './loadSpawnDataset.helper'
import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import {
  SPAWN_PRELOAD_RADIUS_METERS,
  SPAWN_RADIUS_METERS,
  SPAWN_REFRESH_INTERVAL_MS
} from '../../../Constants/Game.constants'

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
    typeof encount¶»§q«^