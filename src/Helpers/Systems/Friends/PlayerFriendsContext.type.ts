import type { GameNotification } from '../../../Types'
import type { usePlayerFriendActions } from './usePlayerFriendActions.hook'

export type PlayerFriendsContextValue = {
  actions: ReturnType<typeof usePlayerFriendActions>
  notifyGameEvent: (notification: GameNotification) => void
  isFriendsTabActive: boolean
}
