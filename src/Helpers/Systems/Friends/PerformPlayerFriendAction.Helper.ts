import type { GameNotification } from '../../../Types'
import type { PlayerFriendActionNotifier } from './PlayerFriendsAction.type'
import { showPlayerFriendActionError } from './ShowPlayerFriendActionError.Helper'

export async function performPlayerFriendAction(
  action: () => Promise<boolean>,
  successNotification: GameNotification,
  notifyGameEvent: PlayerFriendActionNotifier
): Promise<boolean> {
  try {
    if (await action()) {
      notifyGameEvent(successNotification)
      return true
    }

    showPlayerFriendActionError(notifyGameEvent)
  } catch (error) {
    showPlayerFriendActionError(notifyGameEvent, error)
  }

  return false
}
