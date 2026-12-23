import type { PlayerDailyStreaks } from './DailyActivityStreak.type'

export type PlayerFriend = {
  id: string
  friendshipId: string
  name: string
  friendCode: string
  pendingGiftReceivedAt: string | null
  pendingGiftSentAt: string | null
  profile?: PlayerFriendProfile
}

export type PlayerFriendRequest = {
  id: string
  name: string
  friendCode: string
  createdAt: string
}

export type PlayerFriendsState = {
  friendCode: string
  friends: PlayerFriend[]
  sentRequests: PlayerFriendRequest[]
  receivedRequests: PlayerFriendRequest[]
}

export type PlayerFriendProfile = {
  id: string
  name: string
  experience: number
  dailyStreaks: PlayerDailyStreaks
  availableGifts: number
  giftStatus: 'none' | 'sent' | 'received' | 'sent-today'
}

export type PlayerFriendGiftRewards = {
  experience: number
  digitalEnergy: number
  digitamas: number
}

export type PlayerFriendGiftActionResult = {
  availableGifts?: number
  sentAt?: string
  rewards?: PlayerFriendGiftRewards
}
