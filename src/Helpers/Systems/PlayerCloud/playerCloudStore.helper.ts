import type {
  PlayerDigitama,
  PlayerProfile,
  SpawnPlayerState
} from '../../../Types'
import type { StoredCapturedDigimon } from '../Collection/isCapturedDigimon.helper'
import type { StoredPlayerProfile } from '../Profile/isPlayerProfile.helper'
import { getTexts } from '../../Language'
import { isCapturedDigimon } from '../Collection/isCapturedDigimon.helper'
import { isPlayerProfile } from '../Profile/isPlayerProfile.helper'
import { isPlayerDigitama } from './isPlayerDigitama.helper'
import { isSpawnPlayerState } from './isSpawnPlayerState.helper'
import {
  isPlayerCloudActionResponse,
  type PlayerCloudActionResponse
} from './isPlayerCloudActionResponse.helper'

import { PLAYER_COLLECTION_STORAGE_KEY } from '../../../Constants/Collection.constants'
import { PLAYER_DIGITAMAS_STORAGE_KEY } from '../../../Constants/Digitama.constants'
import { PLAYER_PROFILE_STORAGE_KEY } from '../../../Constants/Profile.constants'
import { SPAWN_PLAYER_STATE_STORAGE_KEY } from '../../../Constants/Spawns.constants'

export const PLAYER_CLOUD_TOKEN_STORAGE_KEY = 'digimongo_player_session_token'
export const PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY =
  'digimongo_player_refresh_token'

export type PlayerCloudState = {
  profile: StoredPlayerProfile | null
  collection: StoredCapturedDigimon[]
  digitamas: PlayerDigitama[]
  spawnState: SpawnPlayerState
}

type EditablePlayerProfile = Partial<
  Pick<PlayerProfile, 'name' | 'seenPages' | 'digimonCollectionSort'>
>
type PendingPlayerCloudPatch = { profile?: EditablePlayerProfile }

const EMPTY_PLAYER_CLOUD_STATE: PlayerCloudState = {
  profile: null,
  collection: [],
  digitamas: [],
  spawnState: { encounters: {}, dismissed: {} }
}

let playerCloudState = EMPTY_PLAYER_CLOUD_STATE
let isPlayerCloudReady = false
let initializationPromise: Promise<void> | null = null
let pendingPatch: PendingPlayerCloudPatch = {}
let savePromise: Promise<void> | null = null
let retryTimeout: number | null = null
let batchDepth = 0

const listeners = new Set<() => void>()

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizePlayerCloudState(value: unknown): PlayerCloudState {
  const response = isRecord(value) ? value : {}
  const storedState = isRecord(response.state) ? response.state : response

  return {
    profile: isPlayerProfile(storedState.profile) ? storedState.profile : null,
    collection: Array.isArray(storedState.collection)
      ? storedState.collection.filter(isCapturedDigimon)
      : [],
    digitamas: Array.isArray(storedState.digitamas)
      ? storedState.digitamas.filter(isPlayerDigitama)
      : [],
    spawnState: isSpawnPlayerState(storedState.spawnState)
      ? storedState.spawnState
      : { encounters: {}, dismissed: {} }
  }
}

export function getPlayerCloudApiBaseUrl(): string {
  return (import.meta.env.VITE_ACCESS_POINTS_API_URL ?? '').replace(/\/+$/, '')
}

export function getPlayerCloudAccessToken(): string | null {
  if (typeof window === 'undefined') return null

  return window.localStorage.getItem(PLAYER_CLOUD_TOKEN_STORAGE_KEY)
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

export function resetPlayerCloudSession() {
  if (typeof window !== 'undefined') {
    window.removeEventListener('online', handlePlayerCloudOnline)
  }

  if (retryTimeout !== null) {
    window.clearTimeout(retryTimeout)
    retryTimeout = null
  }

  playerCloudState = EMPTY_PLAYER_CLOUD_STATE
  isPlayerCloudReady = false
  initializationPromise = null
  pendingPatch = {}
  savePromise = null
  batchDepth = 0
  notifyPlayerCloudListeners()
}

export function clearLegacyPlayerStorage() {
  window.localStorage.removeItem(PLAYER_PROFILE_STORAGE_KEY)
  window.localStorage.removeItem(PLAYER_COLLECTION_STORAGE_KEY)
  window.localStorage.removeItem(PLAYER_DIGITAMAS_STORAGE_KEY)
  window.localStorage.removeItem(SPAWN_PLAYER_STATE_STORAGE_KEY)
}

function handlePlayerCloudOnline() {
  void flushPlayerCloudState().catch((error) => {
    console.error(
      'Could not synchronize player state after reconnect.',
      error
    )
  })
}

function scheduleRetry() {
  if (retryTimeout !== null) return

  retryTimeout = window.setTimeout(() => {
    retryTimeout = null
    void flushPlayerCloudState().catch((error) => {
      console.error('Could not retry player state synchronization.', error)
    })
  }, 30000)
}

async function flushPlayerCloudState(): Promise<void> {
  if (!isPlayerCloudReady || Object.keys(pendingPatch).length === 0) return

  if (savePromise) {
    await savePromise
    if (Object.keys(pendingPatch).length > 0 && retryTimeout === null) {
      await flushPlayerCloudState()
    }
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
    throw new Error('Não foi possível conectar ao servidor do jogador.')
  }

  savePromise = (async () => {
    while (Object.keys(pendingPatch).length > 0) {
      const patch = pendingPatch
      pendingPatch = {}

      try {
        const response = await fetch(baseUrl + '/api/players/state', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token
          },
          body: JSON.stringify(patch)
        })

        if (!response.ok) {
          const responseBody = await response.text()
          let detail = responseBody

          try {
            const parsedBody = JSON.parse(responseBody)
            detail = Array.isArray(parsedBody.message)
              ? parsedBody.message.join('; ')
              : parsedBody.message || parsedBody.error || responseBody
          } catch {
            // Keep the original response text when the server did not return JSON.
          }

          throw new Error(
            'Player state update failed (HTTP ' +
              response.status +
              ')' +
              (detail ? ': ' + detail : '.')
          )
        }
      } catch (error) {
        pendingPatch = {
          profile: {
            ...(patch.profile ?? {}),
            ...(pendingPatch.profile ?? {})
          }
        }
        scheduleRetry()
        throw error
      }
    }
  })()

  try {
    await savePromise
  } finally {
    savePromise = null
  }
}

export async function flushPlayerCloudChanges(): Promise<void> {
  await flushPlayerCloudState()
}

export async function runPlayerCloudBatch<Result>(
  operation: () => Result | Promise<Result>
): Promise<Result> {
  batchDepth += 1

  try {
    return await operation()
  } finally {
    batchDepth -= 1
    if (batchDepth === 0) {
      await flushPlayerCloudState()
    }
  }
}

export async function initializePlayerCloudSession(): Promise<void> {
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

    const response = await fetch(baseUrl + '/api/players/state', {
      headers: { Authorization: 'Bearer ' + token }
    })

    if (!response.ok) {
      throw new Error(
        'Player state loading failed (HTTP ' + response.status + ').'
      )
    }

    playerCloudState = normalizePlayerCloudState(await response.json())
    isPlayerCloudReady = true

    try {
      clearLegacyPlayerStorage()
    } catch (error) {
      console.error('Could not clear legacy player data.', error)
    }

    notifyPlayerCloudListeners()
    window.addEventListener('online', handlePlayerCloudOnline)
  })().finally(() => {
    initializationPromise = null
  })

  return initializationPromise
}

export async function performPlayerCloudAction(
  path: string,
  body: Record<string, string | number | boolean>,
  idempotencyKey?: string
): Promise<PlayerCloudActionResponse> {
  if (!isPlayerCloudReady) {
    throw new Error('The cloud player session is not ready.')
  }

  if (savePromise) {
    await savePromise
  }

  if (batchDepth > 0 || Object.keys(pendingPatch).length > 0) {
    throw new Error(getTexts('GAME_PLAYER_SYNC_PENDING_ERROR'))
  }

  const baseUrl = getPlayerCloudApiBaseUrl()
  const token = window.localStorage.getItem(PLAYER_CLOUD_TOKEN_STORAGE_KEY)

  if (!baseUrl || !token) {
    throw new Error('Não foi possível conectar ao servidor do jogador.')
  }

  const response = await fetch(baseUrl + path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {})
    },
    body: JSON.stringify(body)
  })

  if (!response.ok) {
    const responseBody = await response.text()
    let detail = responseBody

    try {
      const parsedBody = JSON.parse(responseBody)
      detail = Array.isArray(parsedBody.message)
        ? parsedBody.message.join('; ')
        : parsedBody.message || parsedBody.error || responseBody
    } catch {
      // Keep the original response text when the server did not return JSON.
    }

    throw new Error(
      'Player action failed (HTTP ' +
        response.status +
        ')' +
        (detail ? ': ' + detail : '.')
    )
  }

  const result: unknown = await response.json()

  if (!isPlayerCloudActionResponse(result)) {
    throw new Error('O servidor retornou um estado de jogador inválido.')
  }

  playerCloudState = normalizePlayerCloudState(result.state)
  notifyPlayerCloudListeners()

  return result
}

export async function updatePlayerCloudSection(
  section: 'profile',
  profile: PlayerProfile
): Promise<void> {
  if (!isPlayerCloudReady) {
    throw new Error('The cloud player session is not ready.')
  }

  if (section !== 'profile') {
    throw new Error(
      'As mutações de gameplay precisam usar uma ação do servidor.'
    )
  }

  const profilePatch = {
    name: profile.name,
    seenPages: [...profile.seenPages],
    ...(profile.digimonCollectionSort
      ? {
          digimonCollectionSort: {
            method: profile.digimonCollectionSort.method,
            direction: profile.digimonCollectionSort.direction
          }
        }
      : {})
  }
  const currentProfile = playerCloudState.profile

  playerCloudState = {
    ...playerCloudState,
    profile: { ...(currentProfile ?? {}), ...profile }
  }
  pendingPatch = {
    ...pendingPatch,
    profile: {
      ...(pendingPatch.profile ?? {}),
      ...profilePatch
    }
  }
  notifyPlayerCloudListeners()

  if (batchDepth === 0) {
    await flushPlayerCloudState()
  }
}
