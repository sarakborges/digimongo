export type PlayerFriendsRealtimeAction =
  | 'list'
  | 'send'
  | 'accept'
  | 'reject'
  | 'cancel'
  | 'remove'

export type PendingPlayerFriendsRealtimeAction = {
  resolve: (friends: unknown) => void
  reject: (error: Error) => void
  timeout: number
}

export type PlayerFriendsRealtimeMessage = {
  type?: unknown
  actionId?: unknown
  friends?: unknown
  message?: unknown
}
