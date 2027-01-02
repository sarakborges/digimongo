import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud/Index'

export function usePlayerFriends() {
  const { data: friends } = usePlayerCloudState((state) => state.friends)

  return friends ?? null
}
