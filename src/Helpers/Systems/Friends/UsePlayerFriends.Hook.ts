import { usePlayerCloudState } from '../PlayerCloud/Index'

export function usePlayerFriends() {
  const { data: friends } = usePlayerCloudState((state) => state.friends)

  return friends ?? null
}
