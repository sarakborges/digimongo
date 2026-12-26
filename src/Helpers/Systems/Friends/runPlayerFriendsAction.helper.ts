import type {
  PlayerFriendsBusyRef,
  PlayerFriendsMutation,
  PlayerFriendsMutationVariables
} from './PlayerFriendsAction.type'

export async function runPlayerFriendsAction(
  isBusyRef: PlayerFriendsBusyRef,
  runMutation: PlayerFriendsMutation,
  variables: PlayerFriendsMutationVariables
): Promise<boolean> {
  if (isBusyRef.current) return false

  isBusyRef.current = true

  try {
    await runMutation(variables)
    return true
  } finally {
    isBusyRef.current = false
  }
}
