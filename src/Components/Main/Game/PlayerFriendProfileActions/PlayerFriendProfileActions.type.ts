import type {
  GameNotification,
  PlayerFriendGiftActionResult,
  PlayerFriendProfile
} from '../../../../Types'

export type PlayerFriendProfileActionsProps = {
  profile: PlayerFriendProfile | null
  isLoading: boolean
  isBusy: boolean
  onSendGift: () => Promise<PlayerFriendGiftActionResult>
  onOpenGift: () => Promise<PlayerFriendGiftActionResult>
  notifyGameEvent: (notification: GameNotification) => void
  friendshipId: string
  onRemoveFriend: (friendshipId: string) => Promise<boolean>
  onBack: () => void
}
