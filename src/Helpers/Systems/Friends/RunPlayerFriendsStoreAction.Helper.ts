import { performPlayerFriendsAction } from '../PlayerCloud'
import type { PlayerFriendsMutationVariables } from './PlayerFriendsAction.Type'

export async function runPlayerFriendsStoreAction(
  isBusy: boolean,
  setIsBusy: (isBusy: boolean) => void,
  variables: PlayerFriendsMutationVariables
): Promise<boolean> {
  if (isBusy) return false

  setIsBusy(true)

  try {
    await performPlayerFriendsAction(variables.action, variables.body)
    return true
  } finally {
    setIsBusy(false)
  }
}
