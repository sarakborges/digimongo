import type { AccessPointInteractionResult } from './AccessPointInteraction.type'
import type { DigimonDecomposeActionResult } from './DigimonDecomposeActionResult.type'
import type { PlayerFriendGiftRewards } from './PlayerFriends.type'

export type GameNotification =
  | { type: 'access-point-rewards'; result: AccessPointInteractionResult }
  | { type: 'digimon-decompose-rewards'; result: DigimonDecomposeActionResult }
  | { type: 'friend-request-sent' }
  | { type: 'friend-request-accepted' }
  | { type: 'friend-request-rejected' }
  | { type: 'friend-request-cancelled' }
  | { type: 'friend-removed' }
  | { type: 'friend-gift-sent' }
  | { type: 'friend-gift-opened'; rewards: PlayerFriendGiftRewards }
  | { type: 'friend-code-copy-result'; success: boolean }
  | { type: 'friend-request-received'; requesterName?: string }
  | {
      type: 'friend-request-status'
      status: 'accepted' | 'rejected' | 'cancelled' | 'removed'
    }
  | { type: 'request-failed'; message?: string }
