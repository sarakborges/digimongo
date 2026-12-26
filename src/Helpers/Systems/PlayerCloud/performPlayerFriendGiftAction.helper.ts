import type { PlayerFriendGiftActionResult } from '../../../Types'
import { isRecord } from '../../Validation/isRecord.helper'
import { normalizePlayerCloudState } from './normalizePlayerCloudState.helper'
import { requirePlayerCloudState } from './requirePlayerCloudState.helper'
import { requestPlayerCloudAction } from './requestPlayerCloudAction.helper'
import { setPlayerCloudState } from './setPlayerCloudState.helper'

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
      inventory: currentState.inventory.filter(
        (item) => item.itemId !== 'gift'
      )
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
