import type {
  PlayerDigitama,
  PlayerFriendsState,
  PlayerInventoryItem,
  PlayerProfile,
  SpawnPlayerState
} from '../../../Types'
import { getTexts } from '../../Language'
import { normalizeSpawnPlayerState } from '../../Spawns/normalizeSpawnPlayerState.helper'
import {
  type CaptureActionResult,
  isCaptureActionResult
} from '../Capture/isCaptureActionResult.helper'
import {
  type StoredCapturedDigimon,
  isCapturedDigimon
} from '../Collection/isCapturedDigimon.helper'
import { createEmptyPlayerProfileStatistics } from '../Profile/createEmptyPlayerProfileStatistics.helper'
import {
  type StoredPlayerProfile,
  isPlayerProfile
} from '../Profile/isPlayerProfile.helper'
import { queryClient } from '../Query/queryClient.helper'
import {
  type PlayerFriendsRealtimeAction,
  performPlayerFriendsRealtimeAction
} from '../WorldRealtime/playerFriendsRealtime.helper'
import { PlayerCloudRequestError } from './PlayerCloudRequestError.helper'
import {
  type PlayerCloudActionResponse,
  isPlayerCloudActionResponse
} from './isPlayerCloudActionResponse.helper'
import { isPlayerDigitama } from './isPlayerDigitama.helper'
import { mergePlayerInventoryRewards } from './mergePlayerInventoryRewards.helper'
import { createPlayerCloudPersistence } from './playerCloudPersistence.helper'
import { readPlayerInventoryItems } from './readPlayerInventoryItems.helper'
import { requestPlayerCloud } from './requestPlayerCloud.helper'

import { PLAYER_COLLECTION_STORAGE_KEY } from '../../../Constants/Collection.constants'
import { PLAYER_DIGITAMAS_STORAGE_KEY } from '../../../Constants/Digitama.constants'
import { PLAYER_PROFILE_STORAGE_KEY } from '../../../Constants/Profile.constants'
import { SPAWN_PLAYER_STATE_STORAGE_KEY } from '../../../Constants/Spawns.constants'

export const PLAYER_CLOUD_TOKEN_STORAGE_KEY = 'digimongo_player_session_token'
export const PLAYER_CLOUD_REFRESH_TOKEN_STORAGE_KEY =
  'digimongo_player_refresh_token'
export const PLAYER_CLOUD_STATE_QUERY_KEY = ['player-cloud', 'state'] as const

type PlayerInventoryStatus = 'loading' | 'ready' | 'error'

export type PlayerCloudState = {
  profile: StoredPlayerProfile | null
  collection: StoredCapturedDigimon[]
  digitamas: PlayerDigitama[]
  inventory: PlayerInventoryItem[]
  inventoryStatus: PlayerInventoryStatus
  spawnState: SpawnPlayerState
  friends: PlayerFriendsState | null
}

type EditablePlayerProfile = Partial<
  Pick<PlayerProfile, 'name' | 'seenPages' | 'digimonCollectionSort'>
>

const EMPTY_PLAYER_CLOUD_STATE: PlayerCloudState = {
  profile: null,
  collection: [],
  digitamas: [],
  inventory: [],
  inventoryStatus: 'loading',
  spawnState: { encounters: {}, dismissed: {} },
  friends: null
}

let playerCloudState = EMPTY_PLAYER_CLOUD_STATE
let isPlayerCloudReady = false
let initializationPromise: Promise<void> | null = null
let playerCloudSessionVersion = 0

const listeners = new Set<() => void>()

const playerCloudPersistence = createPlayerCloudPersistence({
  isReady: () => isPlayerCloudReady,
  persistPatch: async (patch) => {
    const baseUrl = getPlayerCloudApiBaseUrl()
    const token = getPlayerCloudAccessToken()

    if (!baseUrl || !token) {
      throw new Error('Não foi possível conectar ao servidor do jogador.')
    }

    await requestPlayerCloud({
      baseUrl,
      token,
      path: '/api/players/state',
      method: 'PATCH',
      body: patch
    })
  }
})

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizePlayerFriendsState(
  value: unknown
): PlayerFriendsState | null {
  if (
    !isRecord(value) ||
    typeof value.friendCode !== 'string' ||
    !Array.isArray(value.friends) ||
    !Array.isArray(value.sentRequests) ||
    !Array.isArray(value.receivedRequests)
  ) {
    return null
  }

  return value as unknown as PlayerFriendsState
}

function normalizeDailyStreak(value: unknown) {
  const streak = isRecord(value) ? value : {}

  return {
    lastDate: typeof streak.lastDate === 'string' ? streak.lastDate : '',
    days:
      Number.isSafeInteger(streak.days) && Number(streak.days) >= 0
        ? Number(streak.days)
        : 0
  }
}

function normalizePlayerProfile(value: unknown): StoredPlayerProfile | null {
  if (!isRecord(value)) return null

  const dailyStreaks = isRecord(value.dailyStreaks) ? value.dailyStreaks : {}
  const storedStatistics = isRecord(value.statistics) ? value.statistics : {}
  const profile = {
    ...value,
    statistics: {
      ...createEmptyPlayerProfileStatistics(),
      ...storedStatistics
    },
    dailyStreaks: {
      captures: normalizeDailyStreak(dailyStreaks.captures),
      accessPoints: normalizeDailyStreak(dailyStreaks.accessPoints)
    }
  }

  return isPlayerProfile(profile) ? profile : null
}

function normalizePlayerCloudState(value: unknown): PlayerCloudState {
  const response = isRecord(value) ? value : {}
  const storedState = isRecord(response.state) ? response.state : response

  return {
    profile: normalizePlayerProfile(storedState.profile),
    collection: Array.isArray(storedState.collection)
      ? storedState.collection.filter(isCapturedDigimon)
      : [],
    digitamas: Array.isArray(storedState.digitamas)
      ? storedState.digitamas.filter(isPlayerDigitama)
      : [],
    inventory: [],
    inventoryStatus: 'loading',
    spawnState: normalizeSpawnPlayerState(storedState.spawnState),
    friends: normalizePlayerFriendsState(
      response.friends ?? storedState.friends
    )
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
  return (
    queryClient.getQueryData<PlayerCloudState>(PLAYER_CLOUD_STATE_QUERY_KEY) ??
    null
  )
}

export function getPlayerCloudStateQueryOptions() {
  return {
    queryKey: PLAYER_CLOUD_STATE_QUERY_KEY,
    queryFn: async () => {
      const state = getPlayerCloudState()

      if (!state) {
        throw new Error('The cloud player session is not ready.')
      }

      return state
    },
    enabled: getPlayerCloudState() !== null,
    staleTime: Infinity,
    gcTime: Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false
  } as const
}

export function subscribePlayerCloudState(listener: () => void) {
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
  }
}

function notifyPlayerCloudListeners() {
  if (isPlayerCloudReady) {
    queryClient.setQueryData(PLAYER_CLOUD_STATE_QUERY_KEY, playerCloudState)
  } else {
    queryClient.removeQueries({
      queryKey: PLAYER_CLOUD_STATE_QUERY_KEY,
      exact: true
    })
  }

  listeners.forEach((listener) => listener())
}

export function resetPlayerCloudSession() {
  if (typeof window !== 'undefined') {
    window.removeEventListener('online', handlePlayerCloudOnline)
  }

  playerCloudSessionVersion += 1
  playerCloudPersistence.reset()
  playerCloudState = EMPTY_PLAYER_CLOUD_STATE
  isPlayerCloudReady = false
  initializationPromise = null
  notifyPlayerCloudListeners()
}

export function clearLegacyPlayerStorage() {
  window.localStorage.removeItem(PLAYER_PROFILE_STORAGE_KEY)
  window.localStorage.removeItem(PLAYER_COLLECTION_STORAGE_KEY)
  window.localStorage.removeItem(PLAYER_DIGITAMAS_STORAGE_KEY)
  window.localStorage.removeItem(SPAWN_PLAYER_STATE_STORAGE_KEY)
}

function handlePlayerCloudOnline() {
  void playerCloudPersistence.flush().catch((error) => {
    console.error('Could not synchronize player state after reconnect.', error)
  })
}

export async function flushPlayerCloudChanges(): Promise<void> {
  await playerCloudPersistence.flush()
}

export async function runPlayerCloudBatch<Result>(
  operation: () => Result | Promise<Result>
): Promise<Result> {
  return playerCloudPersistence.runBatch(operation)
}

export async function initializePlayerCloudSession(): Promise<void> {
  if (isPlayerCloudReady) return
  if (initializationPromise) return initializationPromise

  const sessionVersion = playerCloudSessionVersion
  const initialization = (async () => {
    if (typeof window === 'undefined') {
      throw new Error('A browser is required to initialize the player session.')
    }

    const baseUrl = getPlayerCloudApiBaseUrl()
    const token = getPlayerCloudAccessToken()

    if (!baseUrl || !token) {
      throw new Error('A sessão autenticada do jogador não foi encontrada.')
    }

    const inventoryRequest = requestPlayerCloud({
      baseUrl,
      token,
      path: '/api/players/inventory'
    })
      .then((response) => ({
        items: readPlayerInventoryItems(response),
        status: 'ready' as const
      }))
      .catch((error) => {
        console.error('Could not load player inventory.', error)
        return { items: [], status: 'error' as const }
      })
    const [state, inventory] = await Promise.all([
      requestPlayerCloud({
        baseUrl,
        token,
        path: '/api/players/state'
      }),
      inventoryRequest
    ])

    if (sessionVersion !== playerCloudSessionVersion) return

    playerCloudState = {
      ...normalizePlayerCloudState(state),
      inventory: inventory.items,
      inventoryStatus: inventory.status
    }
    isPlayerCloudReady = true

    try {
      clearLegacyPlayerStorage()
    } catch (error) {
      console.error('Could not clear legacy player data.', error)
    }

    notifyPlayerCloudListeners()
    window.addEventListener('online', handlePlayerCloudOnline)
  })()

  initializationPromise = initialization

  try {
    await initialization
  } finally {
    if (initializationPromise === initialization) {
      initializationPromise = null
    }
  }
}

async function requestPlayerCloudAction(
  path: string,
  body: Record<string, string | number | boolean>,
  idempotencyKey?: string
): Promise<unknown> {
  if (!isPlayerCloudReady) {
    throw new Error('The cloud player session is not ready.')
  }

  const sessionVersion = playerCloudSessionVersion

  await playerCloudPersistence.waitForCurrentSave()

  if (sessionVersion !== playerCloudSessionVersion || !isPlayerCloudReady) {
    throw new Error('The player session changed while the action was running.')
  }

  if (playerCloudPersistence.hasPendingChanges()) {
    throw new Error(getTexts('GAME_PLAYER_SYNC_PENDING_ERROR'))
  }

  const baseUrl = getPlayerCloudApiBaseUrl()
  const token = getPlayerCloudAccessToken()

  if (!baseUrl || !token) {
    throw new Error('Não foi possível conectar ao servidor do jogador.')
  }

  const result = await requestPlayerCloud({
    baseUrl,
    token,
    path,
    method: 'POST',
    body,
    idempotencyKey
  })

  if (sessionVersion !== playerCloudSessionVersion || !isPlayerCloudReady) {
    throw new Error('The player session changed while the action was running.')
  }

  return result
}

export async function performPlayerCloudAction(
  path: string,
  body: Record<string, string | number | boolean>,
  idempotencyKey?: string
): Promise<PlayerCloudActionResponse> {
  const result = await requestPlayerCloudAction(path, body, idempotencyKey)

  if (!isPlayerCloudActionResponse(result)) {
    throw new Error('O servidor retornou um estado de jogador inválido.')
  }

  const currentInventory = playerCloudState.inventory
  const currentFriends = playerCloudState.friends
  const updatedInventory = mergePlayerInventoryRewards(
    currentInventory,
    result.rewards
  )
  const updatedState = normalizePlayerCloudState(result.state)
  playerCloudState = {
    ...updatedState,
    friends: updatedState.friends ?? currentFriends,
    inventory: updatedInventory,
    inventoryStatus:
      updatedInventory === currentInventory
        ? playerCloudState.inventoryStatus
        : 'ready'
  }
  notifyPlayerCloudListeners()

  return result
}

export async function performPlayerFriendsAction(
  action: Exclude<PlayerFriendsRealtimeAction, 'list'>,
  body: Record<string, string> = {}
): Promise<PlayerFriendsState> {
  const result = await performPlayerFriendsRealtimeAction(action, body)
  const friends = normalizePlayerFriendsState(result)

  if (!friends) {
    throw new Error('O servidor retornou dados de amigos inválidos.')
  }

  playerCloudState = { ...playerCloudState, friends }
  notifyPlayerCloudListeners()

  return friends
}

export async function refreshPlayerFriendsState(): Promise<void> {
  if (!isPlayerCloudReady) return

  const sessionVersion = playerCloudSessionVersion
  const response = await performPlayerFriendsRealtimeAction('list')

  if (sessionVersion !== playerCloudSessionVersion || !isPlayerCloudReady) {
    return
  }

  const friends = normalizePlayerFriendsState(response)

  if (!friends) {
    throw new Error('O servidor retornou dados de amigos inválidos.')
  }

  playerCloudState = { ...playerCloudState, friends }
  notifyPlayerCloudListeners()
}

export async function performPlayerCaptureAction(
  spawnId: string,
  noErrors: boolean
): Promise<CaptureActionResult> {
  const result = await requestPlayerCloudAction('/api/players/captures', {
    spawnId,
    noErrors
  })

  if (!isCaptureActionResult(result)) {
    throw new Error('O servidor retornou uma resposta de captura inválida.')
  }

  const encounters = { ...playerCloudState.spawnState.encounters }
  const localSpawnExpiry = encounters[spawnId]?.expiresAt
  delete encounters[spawnId]

  const dismissed = { ...playerCloudState.spawnState.dismissed }
  const spawnExpiresAt = result.spawnExpiresAt || localSpawnExpiry

  if (spawnExpiresAt) {
    dismissed[spawnId] = spawnExpiresAt
  }

  playerCloudState = {
    ...playerCloudState,
    profile: result.profile,
    collection: [
      ...playerCloudState.collection.filter(
        (digimon) => digimon.id !== result.digimon.id
      ),
      result.digimon
    ],
    spawnState: { encounters, dismissed }
  }
  notifyPlayerCloudListeners()

  return result
}

export async function updatePlayerCloudProfile(
  profile: PlayerProfile
): Promise<void> {
  if (!isPlayerCloudReady) {
    throw new Error('The cloud player session is not ready.')
  }

  const profilePatch: EditablePlayerProfile = {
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

  const previousProfile = playerCloudState.profile
  playerCloudState = {
    ...playerCloudState,
    profile: { ...(playerCloudState.profile ?? {}), ...profile }
  }
  playerCloudPersistence.enqueueProfilePatch(profilePatch)
  notifyPlayerCloudListeners()

  if (!playerCloudPersistence.isBatching()) {
    try {
      await playerCloudPersistence.flush()
    } catch (error) {
      const isClientError =
        error instanceof PlayerCloudRequestError &&
        error.status >= 400 &&
        error.status < 500

      if (isClientError) {
        playerCloudState = { ...playerCloudState, profile: previousProfile }
        notifyPlayerCloudListeners()
      }

      throw error
    }
  }
}
