import { usePlayerCloudState } from '../PlayerCloud'

export function usePlayerFriends() {
  const { data: friends } = usePlayerCloudState((state) => state.friends)

  return friends ?? null
}
