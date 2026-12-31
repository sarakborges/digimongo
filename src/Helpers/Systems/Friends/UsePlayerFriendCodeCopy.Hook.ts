import { useCallback } from 'react'

import type { PlayerFriendActionNotifier } from './PlayerFriendsAction.Type'

export function usePlayerFriendCodeCopy(
  friendCode: string,
  notifyGameEvent: PlayerFriendActionNotifier
) {
  return useCallback(async () => {
    try {
      await navigator.clipboard.writeText(friendCode)
      notifyGameEvent({ type: 'friend-code-copy-result', success: true })
    } catch {
      notifyGameEvent({ type: 'friend-code-copy-result', success: false })
    }
  }, [friendCode, notifyGameEvent])
}
