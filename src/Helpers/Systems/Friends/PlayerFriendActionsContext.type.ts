import type { GameNotification } from '../../../Types'
import type { usePlayerFriendActions } from './usePlayerFriendActions.hook'

export type PlayerFriendActionsContextValue = {
  actions: ReturnType<typeof usePlayerFriendActions>
  notifyGameEvent: (notification: GameNotification) => void
}
