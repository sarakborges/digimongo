import { getPlayerCloudState } from './GetPlayerCloudState.Helper'
import { setPlayerCloudState } from './SetPlayerCloudState.Helper'

import type { PlayerFriendProfile } from '@/Types/Index'

import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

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
}
