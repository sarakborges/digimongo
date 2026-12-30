import type { GameNotification } from '../../../Types'

export type PlayerFriendActionNotifier = (
  notification: GameNotification
) => void

export type PlayerFriendOperation =
  | { type: 'add'; friendCode: string }
  | { type: 'accept'; requestId: string }
  | { type: 'reject'; requestId: string }
  | { type: 'cancel'; requestId: string }
  | { type: 'remove'; friendshipId: string }

export type PlayerFriendsActionMethods = {
  sendFriendRequest: (friendCode: string) => Promise<boolean>
  acceptFriendRequest: (requestId: string) => Promise<boolean>
  rejectFriendRequest: (requestId: string) => Promise<boolean>
  cancelFriendRequest: (requestId: string) => Promise<boolean>
  removeFriend: (friendshipId: string) => Promise<boolean>
}

export type PlayerFriendsMutationVariables = {
  action: 'send' | 'accept' | 'reject' | 'cancel' | 'remove'
  body: Record<string, string>
}

export type PlayerFriendsBusyRef = {
  current: boolean
}

export type PlayerFriendsMutation = (
  variables: PlayerFriendsMutationVariables
) => Promise<unknown>
