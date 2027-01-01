import type {
  PlayerFriendGiftActionResult,
  PlayerFriendProfile
} from '@/Types'

export type FriendProfileActionsProps = {
  friendshipId: string
  profile: PlayerFriendProfile | null
  isGiftBusy: boolean
  sendGift: () => Promise<PlayerFriendGiftActionResult>
  openGift: () => Promise<PlayerFriendGiftActionResult>
}
