import type { WorldSnapshot } from '@/Types/Index'

import type { usePlayerLocation } from '@/Helpers/Systems/Player/Index'

export type UseGameWorldProps = {
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
}
