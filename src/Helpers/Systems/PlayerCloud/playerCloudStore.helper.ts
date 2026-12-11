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

export const PLAYER_CLOUD_TOKEN_STORAGE_KEY = 'digimongo_player_session_token'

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

function createSessionToken(): string {
  const bytes = new Uint8Array(32)
  window.crypto.getRandomValues(bytes)

  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('')

  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '')
}

export function getPlayerCloudApiBaseUrl(): string {
  return (import.meta.env.VITE_ACCESS_POINTS_API_URL ?? '').replace(/\/+$/, '')
}

export function getPlayerCloudState(): PlayerCloudState | null {
  return isPlayerCloudReady ? playerCloudState : null
}

export function subscribePlayerCloudState(listener: () => void) {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

function notifyPlayerCloudListeners() {
  listeners.forEach((listener) => listener())
}

function clearLegacyPlayerStorage() {
  window.localStorage.removeItem(PLAYER_PROFILE_STORAGE_KEY)
  window.localStorage.removeItem(PLAYER_COLLECTION_STORAGE_KEY)
  window.localStorage.removeItem(PLAYER_DIGITAMAS_STORAGE_KEY)
  window.localStorage.removeItem(SPAWN_PLAYER_STATE_STORAGE_KEY)
}

function scheduleRetry() {
  if (retryTimeout !== null) return

  retryTimeout = window.setTimeout(() => {
    retryTimeout = null
    void flushPlayerCloudState()
  }, 30000)
}

async function flushPlayerCloudState() {
  if (
    !isPlayerCloudReady ||
    isSaving ||
    Object.keys(pendingPatch).length === 0
  ) {
    return
  }

  if (retryTimeout !== null) {
    window.clearTimeout(retryTimeout)
    retryTimeout = null
  }

  const baseUrl = getPlayerCloudApiBaseUrl()
  const token = window.localStorage.getItem(PLAYER_CLOUD_TOKEN_STORAGE_KEY)

  if (!baseUrl || !token) {
    scheduleRetry()
    return
  }

  isSaving = true

  while (Object.keys(pendingPatch).length > 0) {
    const patch = pendingPatch
    pendingPatch = {}

    try {
      const response = await fetch(`${baseUrl}/api/players/state`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(patch)
      })

      if (!response.ok) {
        throw new Error(`Player state update failed (HTTP ${response.status}).`)
      }
    } catch (error) {
      pendingPatch = { ...patch, ...pendingPatch }
      console.error('Could not synchronize player state.', error)
      scheduleRetry()
      break
    }
  }

  isSaving = false
}

export async function initializePlayerCloudSession(
  initialState: PlayerCloudState
): Promise<void> {
  if (isPlayerCloudReady) return
  if (initializationPromise) return initializationPromise

  initializationPromise = (async () => {
    if (typeof window === 'undefined') {
      throw new Error('A browser is required to initialize the player session.')
    }

    const baseUrl = getPlayerCloudApiBaseUrl()

    if (!baseUrl) {
      throw new Error('VITE_ACCESS_POINTS_API_URL is not configured.')
    }

    let token = window.localStorage.getItem(PLAYER_CLOUD_TOKEN_STORAGE_KEY)

    if (!token) {
      token = createSessionToken()
      window.localStorage.setItem(PLAYER_CLOUD_TOKEN_STORAGE_KEY, token)
    }

    const response = await fetch(`${baseUrl}/api/players/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        token,
        initialState: {
          ...(initialState.profile ? { profile: initialState.profile } : {}),
          collection: initialState.collection,
          digitamas: initialState.digitamas,
          spawnState: initialState.spawnState
        }
      })
    })

    if (!response.ok) {
      throw new Error(
        `Player session initialization failed (HTTP ${response.status}).`
      )
    }

    const responseData: unknown = await response.json()

    playerCloudState = normalizePlayerCloudState(responseData)
    isPlayerCloudReady = true
    try {
      clearLegacyPlayerStorage()
    } catch (error) {
      console.error('Could not clear migrated local player data.', error)
    }

    notifyPlayerCloudListeners()
    window.addEventListener('online', () => void flushPlayerCloudState())
  })().finally(() => {
    initializationPromise = null
  })

  return initializationPromise
}

export function updatePlayerCloudSection<Section extends PlayerCloudSection>(
  section: Section,
  value: PlayerCloudState[Section]
) {
  if (!isPlayerCloudReady) {
    throw new Error('The cloud player session is not ready.')
  }

  if (playerCloudState[section] === value) return

  playerCloudState = { ...playerCloudState, [section]: value }
  pendingPatch = { ...pendingPatch, [section]: value }
  notifyPlayerCloudListeners()
  void flushPlayerCloudState()
}
