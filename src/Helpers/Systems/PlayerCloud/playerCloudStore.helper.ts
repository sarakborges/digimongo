import type {
  CapturedDigimon,
  PlayerDigitama,
  PlayerProfile,
  SpawnPlayerState
} from '../../../Types'

import { PLAYER_COLLECTION_STORAGE_KEY } from '../../../Constants/Collection.constants'
import { PLAYER_DIGITAMAS_STORAGE_KEY } from '../../../Constants/Digitama.constants'
import { PLAYER_PROFILE_STORAGE_KEY } from '../../../Constants/Profile.constants'
import { SPAWN_PLAYER_STATE_STORAGE_KEY } from '../../../Constants/Spawns.constants'

export const PLAYER_CLOUD_TOKEN_STORAGE_KEY = 'digimongo_player_session_token'\nexport const PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY = 'digimongo_player_refresh_token'

export type PlayerCloudState = {
  profile: PlayerProfile | null
  collection: unknown[]
  digitamas: PlayerDigitama[]
  spawnState: SpawnPlayerState
}

type PlayerCloudSection = keyof PlayerCloudState

const EMPTY_PLAYER_CLOUD_STATE: PlayerCloudState = {
  profile: null,
  collection: [],
  digitamas: [],
  spawnState: { encounters: {}, dismissed: {} }
}

let playerCloudState = EMPTY_PLAYER_CLOUD_STATE
let isPlayerCloudReady = false
let initializationPromise: Promise<void> | null = null
let pendingPatch: Partial<PlayerCloudState> = {}
let isSaving = false
let retryTimeout: number | null = null

const listeners = new Set<() => void>()

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizePlayerCloudState(value: unknown): PlayerCloudState {
  const response = isRecord(value) ? value : {}
  const storedState = isRecord(response.state) ? response.state : response

  return {
    profile: isRecord(storedState.profile)
      ? (storedState.profile as unknown as PlayerProfile)
      : null,
    collection: Array.isArray(storedState.collection)
      ? (storedState.collection as CapturedDigimon[])
      : [],
    digitamas: Array.isArray(storedState.digitamas)
      ? (storedState.digitamas as PlayerDigitama[])
      : [],
    spawnState: isRecord(storedState.spawnState)
      ? (storedState.spawnState as unknown as SpawnPlayerState)
      : { encounters: {}, dismissed: {} }
  }
}

export async function initializePlayerCloudSession(
  _initialState: PlayerCloudState
): Promise<void> {
  if (isPlayerCloudReady) return
  if (initializationPromise) return initializationPromise

  initializationPromise = (async () => {
    if (typeof window === 'undefined') {
      throw new Error('A browser is required to initialize the player session.')
    }

    const baseUrl = getPlayerCloudApiBaseUrl()
    const token = window.localStorage.getItem(PLAYER_CLOUD_TOKEN_STORAGE_KEY)

    if (!baseUrl || !token) {
      throw new Error('A sessão autenticada do jogador não foi encontrada.')
    }

    const response = await fetch(`${baseUrl}/api/players/state`, {
      headers: { Authorization: `Bearer ${token}` }
    })

    if (!response.ok) {
      throw new Error(`Player state loading failed (HTTP ${response.status}).`)
    }

    playerCloudState = normalizePlayerCloudState(await response.json())
    isPlayerCloudReady = true
    try {
      clearLegacyPlayerStorage()
    } catch (error) {
      console.error('Could not clear legacy player data.', error)
    }

    notifyPlayerCloudListeners()
    window.addEventListener('online', () => void flushPlayerCloudState())
  })().finally(() => {
    initializationPromise = null
  })

  return initializationPromise
}

