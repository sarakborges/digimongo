import type { GameNotification, PlayerFriend } from '../../../../Types'

export type PlayerFriendProfileScreenProps = {
  friend: PlayerFriend
  onBack: () => void
  onRemoveFriend: (friendshipId: string) => Promise<boolean>
  notifyGameEvent: (notification: GameNotification) => void
}
