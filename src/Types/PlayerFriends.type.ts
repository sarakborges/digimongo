export type PlayerFriend = {
  name: string
  friendCode: string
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

export type PlayerFriendsTab = 'list' | 'requests' | 'add'
