import type { GameNotification } from '../../../Types'

export type PlayerFriendActionNotifier = (
  notification: GameNotification
) => void

export type PlayerFriendsActionMethods = {
  sendFriendRequest: (friendCode: string) => Promise<boolean>
  acceptFriendRequest: (requestId: string) => Promise<boolean>
  rejectFriendRequest: (requestId: string) => Promise<boolean>
  cancelFriendRequest: (requestId: string) => Promise<boolean>
  removeFriend: (friendshipId: string) => Promise<boolean>
}
