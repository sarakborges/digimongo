import type { PlayerProfile } from '../../../Types'
import type { CaptureActionResult } from '../Capture/isCaptureActionResult.helper'
import { isCaptureActionResult } from '../Capture/isCaptureActionResult.helper'
import type { PlayerCloudState } from './PlayerCloudState.type'
import { PlayerCloudRequestError } from './PlayerCloudRequestError.helper'
import type { PlayerCloudActionResponse } from './isPlayerCloudActionResponse.helper'
import { isPlayerCloudActionResponse } from './isPlayerCloudActionResponse.helper'
import { mergePlayerInventoryRewards } from './mergePlayerInventoryRewards.helper'
import type { EditablePlayerProfile } from './playerCloudPersistence.helper'

type PlayerCloudActionsStoreOptions = {
  requireState: () => PlayerCloudState
  setState: (state: PlayerCloudState) => void
  normalizeState: (value: unknown) => PlayerCloudState
  requestAction: (
    path: string,
    body: Record<string, string | number | boolean>,
    idempotencyKey?: string
  ) => Promise<unknown>
  persistence: {
    enqueueProfilePatch: (profile: EditablePlayerProfile) => void
    isBatching: () => boolean
    flush: () => Promise<void>
  }
}

export function createPlayerCloudActionsStore({
  requireState,
  setState,
  normalizeState,
  requestAction,
  persistence
}: PlayerCloudActionsStoreOptions) {
  async function performPlayerCloudAction(
    path: string,
    body: Record<string, string | number | boolean>,
    idempotencyKey?: string
  ): Promise<PlayerCloudActionResponse> {
    const result = await requestAction(path, body, idempotencyKey)

    if (!isPlayerCloudActionResponse(result)) {
      throw new Error('O servidor retornou um estado de jogador inválido.')
    }

    const currentState = requireState()
    const currentInventory = currentState.inventory
    const currentFriends = currentState.friends
    const updatedInventory = mergePlayerInventoryRewards(
      currentInventory,
      result.rewards
    )
    const updatedState = normalizeState(result.state)
    setState({
      ...updatedState,
      friends: updatedState.friends ?? currentFriends,
      inventory: updatedInventory,
      inventoryStatus:
        updatedInventory === currentInventory
          ? currentState.inventoryStatus
          : 'ready'
    })

    return result
  }

  async function performPlayerCaptureAction(
    spawnId: string,
    noErrors: boolean
  ): Promise<CaptureActionResult> {
    const result = await requestAction('/api/players/captures', {
      spawnId,
      noErrors
    })

    if (!isCaptureActionResult(result)) {
      throw new Error('O servidor retornou uma resposta de captura inválida.')
    }

    const currentState = requireState()
    const encounters = { ...currentState.spawnState.encounters }
    const localSpawnExpiry = encounters[spawnId]?.expiresAt
    delete encounters[spawnId]

    const dismissed = { ...currentState.spawnState.dismissed }
    const spawnExpiresAt = result.spawnExpiresAt || localSpawnExpiry

    if (spawnExpiresAt) {
      dismissed[spawnId] = spawnExpiresAt
    }

    setState({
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

    return result
  }

  async function updatePlayerCloudProfile(
    profile: PlayerProfile
  ): Promise<void> {
    const currentState = requireState()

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
    setState({
      ...currentState,
      profile: { ...(currentState.profile ?? {}), ...profile }
    })
    persistence.enqueueProfilePatch(profilePatch)

    if (!persistence.isBatching()) {
      try {
        await persistence.flush()
      } catch (error) {
        const isClientError =
          error instanceof PlayerCloudRequestError &&
          error.status >= 400 &&
          error.status < 500

        if (isClientError) {
          const latestState = requireState()
          setState({ ...latestState, profile: previousProfile })
        }

        throw error
      }
    }
  }

  return {
    performPlayerCloudAction,
    performPlayerCaptureAction,
    updatePlayerCloudProfile
  }
}
