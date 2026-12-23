import type {
  Coordinates,
  PlayerDigitama,
  PlayerFriendGiftActionResult,
  PlayerFriendProfile,
  PlayerFriendsState,
  PlayerInventoryItem,
  PlayerProfile,
  SpawnPlayerState,
  WorldSnapshot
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
import { normalizeDailyActivityStreak } from '../Profile/normalizeDailyActivityStreak.helper'
import { queryClient } from '../Query/queryClient.helper'
import { parseWorldSnapshot } from '../WorldRealtime/parseWorldSnapshot.helper'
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

let initializationPromise: Promise<WorldSnapshot> | null = null
let initialWorldSnapshot: WorldSnapshot | null = null
let playerCloudSessionVersion = 0

const listeners = new Set<() => void>()

const playerCloudPersistence = createPlayerCloudPersistence({
  isReady: () => getPlayerCloudState() !== null,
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

export function updatePlayerFriendProfile(
  friendId: string,
  value: unknown
): void {
  const currentState = getPlayerCloudState()

  if (
    !currentState?.friends ||
    !isRecord(value) ||
    value.id !== friendId ||
    typeof value.name !== 'string' ||
    typeof value.experience !== 'number' ||
    !Number.isFinite(value.experience) ||
    !isRecord(value.dailyStreaks)
  ) {
    return
  }

  const captures = value.dailyStreaks.captures
  const accessPoints = value.dailyStreaks.accessPoints

  if (!isRecord(captures) || !isRecord(accessPoints)) return

  const currentFriend = currentState.friends.friends.find(
    (friend) => friend.id === friendId
  )

  if (!currentFriend) return

  const profile: PlayerFriendProfile = {
    id: friendId,
    name: value.name,
    experience: Math.max(0, value.experience),
    dailyStreaks: {
      captures: {
        lastDate:
          typeof captures.lastDate === 'string' ? captures.lastDate : '',
        days: Math.max(0, Number(captures.days) || 0)
      },
      accessPoints: {
        lastDate:
          typeof accessPoints.lastDate === 'string'
            ? accessPoints.lastDate
            : '',
        days: Math.max(0, Number(accessPoints.days) || 0)
      }
    },
    availableGifts:
      currentState.profile?.availableGifts ??
      currentFriend.profile?.availableGifts ??
      0,
    giftStatus: currentFriend.profile?.giftStatus ?? 'none'
  }

  setPlayerCloudState({
    ...currentState,
    friends: {
      ...currentState.friends,
      friends: currentState.friends.friends.map((friend) =>
        friend.id === friendId
          ? { ...friend, name: profile.name, profile }
          : friend
      )
    }
  })
  notifyPlayerCloudListeners()
}

function normalizePlayerProfile(value: unknown): StoredPlayerProfile | null {
  if (!isRecord(value)) return null

  const dailyStreaks = isRecord(value.dailyStreaks) ? value.dailyStreaks : {}
  const storedStatistics = isRecord(value.statistics) ? value.statistics : {}
  const profile = {
    ...value,
    fieldCodes: isRecord(value.fieldCodes) ? value.fieldCodes : {},
    attributeCodes: isRecord(value.attributeCodes) ? value.attributeCodes : {},
    statistics: {
      ...createEmptyPlayerProfileStatistics(),
      ...storedStatistics
    },
    dailyStreaks: {
      captures: normalizeDailyActivityStreak(dailyStreaks.captures),
      accessPoints: normalizeDailyActivityStreak(dailyStreaks.accessPoints)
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

function setPlayerCloudState(state: PlayerCloudState) {
  queryClient.setQueryData(PLAYER_CLOUD_STATE_QUERY_KEY, state)
}

function requirePlayerCloudState(): PlayerCloudState {
  const state = getPlayerCloudState()

  if (!state) {
    throw new Error('The cloud player session is not ready.')
  }

  return state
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
  listeners.forEach((listener) => listener())
}

export function resetPlayerCloudSession() {
  if (typeof window !== 'undefined') {
    window.removeEventListener('online', handlePlayerCloudOnline)
  }

  playerCloudSessionVersion += 1
  playerCloudPersistence.reset()
  queryClient.removeQueries({
    queryKey: PLAYER_CLOUD_STATE_QUERY_KEY,
    exact: true
  })
  initializationPromise = null
  initialWorldSnapshot = null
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

export async function initializePlayerCloudSession(
  position: Coordinates
): Promise<WorldSnapshot> {
  if (getPlayerCloudState() && initialWorldSnapshot) return initialWorldSnapshot
  if (initializationPromise) return initializationPromise

  const sessionVersion = playerCloudSessionVersion
  const initialization = (async (): Promise<WorldSnapshot> => {
    if (typeof window === 'undefined') {
      throw new Error('A browser is required to initialize the player session.')
    }

    const baseUrl = getPlayerCloudApiBaseUrl()
    const token = getPlayerCloudAccessToken()

    if (!baseUrl || !token) {
      throw new Error('A sessão autenticada do jogador não foi encontrada.')
    }

    const response = await requestPlayerCloud({
      baseUrl,
      token,
      path: '/api/players/bootstrap',
      method: 'POST',
      body: {
        latitude: position.latitude,
        longitude: position.longitude
      }
    })

    if (!isRecord(response)) {
      throw new Error('The player bootstrap response is invalid.')
    }

    const nextState = normalizePlayerCloudState(response)
    const inventory = readPlayerInventoryItems(response.inventory)
    const friends = normalizePlayerFriendsState(response.friends)
    const worldSnapshot = parseWorldSnapshot(response.world)

    if (!worldSnapshot) {
      throw new Error('The player bootstrap response is incomplete.')
    }

    if (sessionVersion !== playerCloudSessionVersion) return worldSnapshot

    setPlayerCloudState({
      ...nextState,
      inventory,
      inventoryStatus: response.inventoryStatus === 'error' ? 'error' : 'ready',
      friends
    })
    initialWorldSnapshot = worldSnapshot

    try {
      clearLegacyPlayerStorage()
    } catch (error) {
      console.error('Could not clear legacy player data.', error)
    }

    notifyPlayerCloudListeners()
    window.addEventListener('online', handlePlayerCloudOnline)

    return worldSnapshot
  })()

  initializationPromise = initialization

  try {
    return await initialization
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
  if (!getPlayerCloudState()) {
    throw new Error('The cloud player session is not ready.')
  }

  const sessionVersion = playerCloudSessionVersion

  await playerCloudPersistence.waitForCurrentSave()

  if (sessionVersion !== playerCloudSessionVersion || !getPlayerCloudState()) {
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

  if (sessionVersion !== playerCloudSessionVersion || !getPlayerCloudState()) {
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

  const currentState = requirePlayerCloudState()
  const currentInventory = currentState.inventory
  const currentFriends = currentState.friends
  const updatedInventory = mergePlayerInventoryRewards(
    currentInventory,
    result.rewards
  )
  const updatedState = normalizePlayerCloudState(result.state)
  setPlayerCloudState({
    ...updatedState,
    friends: updatedState.friends ?? currentFriends,
    inventory: updatedInventory,
    inventoryStatus:
      updatedInventory === currentInventory
        ? currentState.inventoryStatus
        : 'ready'
  })
  notifyPlayerCloudListeners()

  return result
}

export async function performPlayerFriendGiftAction(
  friendId: string,
  action: 'send' | 'open'
): Promise<PlayerFriendGiftActionResult> {
  const path =
    '/api/players/friends/' +
    encodeURIComponent(friendId) +
    '/gifts' +
    (action === 'open' ? '/open' : '')
  const result = await requestPlayerCloudAction(path, {})

  if (!isRecord(result)) {
    throw new Error('O servidor retornou uma resposta de gift inválida.')
  }

  const currentState = requirePlayerCloudState()
  let nextState = currentState

  if (action === 'send' && typeof result.availableGifts === 'number') {
    nextState = {
      ...currentState,
      profile: currentState.profile
        ? {
            ...currentState.profile,
            availableGifts: result.availableGifts
          }
        : currentState.profile,
      inventory: currentState.inventory.filter((item) => item.itemId !== 'gift')
    }
  }

  if (action === 'open' && isRecord(result.state)) {
    const updatedState = normalizePlayerCloudState(result.state)
    nextState = {
      ...currentState,
      profile: updatedState.profile,
      digitamas: updatedState.digitamas
    }
  }

  if (currentState.friends) {
    nextState = {
      ...nextState,
      friends: {
        ...currentState.friends,
        friends: currentState.friends.friends.map((friend) =>
          friend.id !== friendId
            ? friend
            : {
                ...friend,
                pendingGiftReceivedAt:
                  action === 'open' ? null : friend.pendingGiftReceivedAt,
                pendingGiftSentAt:
                  action === 'send'
                    ? typeof result.sentAt === 'string'
                      ? result.sentAt
                      : new Date().toISOString()
                    : friend.pendingGiftSentAt
              }
        )
      }
    }
  }

  setPlayerCloudState(nextState)
  notifyPlayerCloudListeners()

  const rewards = isRecord(result.rewards) ? result.rewards : null
  return {
    ...(typeof result.availableGifts === 'number'
      ? { availableGifts: result.availableGifts }
      : {}),
    ...(typeof result.sentAt === 'string' ? { sentAt: result.sentAt } : {}),
    ...(rewards
      ? {
          rewards: {
            experience: Number(rewards.experience) || 0,
            digitalEnergy: Number(rewards.digitalEnergy) || 0,
            digitamas: Number(rewards.digitamas) || 0
          }
        }
      : {})
  }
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

  const currentState = requirePlayerCloudState()
  setPlayerCloudState({ ...currentState, friends })
  notifyPlayerCloudListeners()

  return friends
}

export async function refreshPlayerFriendsState(): Promise<void> {
  if (!getPlayerCloudState()) return

  const sessionVersion = playerCloudSessionVersion
  const response = await performPlayerFriendsRealtimeAction('list')

  if (sessionVersion !== playerCloudSessionVersion || !getPlayerCloudState()) {
    return
  }

  const friends = normalizePlayerFriendsState(response)

  if (!friends) {
    throw new Error('O servidor retornou dados de amigos inválidos.')
  }

  const currentState = requirePlayerCloudState()
  setPlayerCloudState({ ...currentState, friends })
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

  const currentState = requirePlayerCloudState()
  const encounters = { ...currentState.spawnState.encounters }
  const localSpawnExpiry = encounters[spawnId]?.expiresAt
  delete encounters[spawnId]

  const dismissed = { ...currentState.spawnState.dismissed }
  const spawnExpiresAt = result.spawnExpiresAt || localSpawnExpiry

  if (spawnExpiresAt) {
    dismissed[spawnId] = spawnExpiresAt
  }

  setPlayerCloudState({
    ...currentState,
    profile: result.profile,
    collection: [
      ...currentState.collection.filter(
        (digimon) => digimon.id !== result.digimon.id
      ),
      result.digimon
    ],
    spawnState: { encounters, dismissed }
  })
  notifyPlayerCloudListeners()

  return result
}

export async function updatePlayerCloudProfile(
  profile: PlayerProfile
): Promise<void> {
  const currentState = requirePlayerCloudState()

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

  const previousProfile = currentState.profile
  setPlayerCloudState({
    ...currentState,
    profile: { ...(currentState.profile ?? {}), ...profile }
  })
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
        const latestState = requirePlayerCloudState()
        setPlayerCloudState({ ...latestState, profile: previousProfile })
        notifyPlayerCloudListeners()
      }

      throw error
    }
  }
}
