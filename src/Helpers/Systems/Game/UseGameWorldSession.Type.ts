import type { WorldSnapshot } from '@/Types/Index'

import type { usePlayerLocation } from '@/Helpers/Systems/Player/UsePlayerLocation.Hook'

export type UseGameWorldSessionProps = {
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
}
