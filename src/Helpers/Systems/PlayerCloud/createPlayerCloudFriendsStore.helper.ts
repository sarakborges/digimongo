import { isRecord } from '../../Validation/isRecord.helper'
import type {
  PlayerFriendGiftActionResult,
  PlayerFriendProfile,
  PlayerFriendsState
} from '../../../Types'
import { performPlayerFriendsRealtimeAction } from '../WorldRealtime/playerFriendsRealtime.helper'
import type { PlayerFriendsRealtimeAction } from '../WorldRealtime/playerFriendsRealtime.helper'
import type { PlayerCloudState } from './PlayerCloudState.type'
import { normalizePlayerFriendsState } from './normalizePlayerFriendsState.helper'

type PlayerCloudFriendsStoreOptions = {
  getState: () => PlayerCloudState | null
  setState: (state: PlayerCloudState) => void
  requireState: () => PlayerCloudState
  requestAction: (
    path: string,
    body: Record<string, string | number | boolean>,
    idempotencyKey?: string
  ) => Promise<unknown>
  normalizeCloudState: (value: unknown) => PlayerCloudState
  getSessionVersion: () => number
}

export function createPlayerCloudFriendsStore({
  getState,
  setState,
  requireState,
  requestAction,
  normalizeCloudState,
  getSessionVersion
}: PlayerCloudFriendsStoreOptions) {
  function updatePlayerFriendProfile(friendId: string, value: unknown): void {
    const currentState = getState()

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

    setState({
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
  }

  async function performPlayerFriendGiftAction(
    friendId: string,
    action: 'send' | 'open'
  ): Promise<PlayerFriendGiftActionResult> {
    const path =
      '/api/players/friends/' +
      encodeURIComponent(friendId) +
      '/gifts' +
      (action === 'open' ? '/open' : '')
    const result = await requestAction(path, {})

    if (!isRecord(result)) {
      throw new Error('O servidor retornou uma resposta de gift inválida.')
    }

    const currentState = requireState()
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
      const updatedState = normalizeCloudState(result.state)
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

    setState(nextState)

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

  async function performPlayerFriendsAction(
    action: Exclude<PlayerFriendsRealtimeAction, 'list'>,
    body: Record<string, string> = {}
  ): Promise<PlayerFriendsState> {
    const result = await performPlayerFriendsRealtimeAction(action, body)
    const friends = normalizePlayerFriendsState(result)

    if (!friends) {
      throw new Error('O servidor retornou dados de amigos inválidos.')
    }

    const currentState = requireState()
    setState({ ...currentState, friends })

    return friends
  }

  async function refreshPlayerFriendsState(): Promise<void> {
    if (!getState()) return

    const sessionVersion = getSessionVersion()
    const response = await performPlayerFriendsRealtimeAction('list')

    if (sessionVersion !== getSessionVersion() || !getState()) return

    const friends = normalizePlayerFriendsState(response)

    if (!friends) {
      throw new Error('O servidor retornou dados de amigos inválidos.')
    }

    const currentState = requireState()
    setState({ ...currentState, friends })
  }

  return {
    updatePlayerFriendProfile,
    performPlayerFriendGiftAction,
    performPlayerFriendsAction,
    refreshPlayerFriendsState
  }
}
