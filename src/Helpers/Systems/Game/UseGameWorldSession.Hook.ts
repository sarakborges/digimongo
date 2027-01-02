import type { WorldSnapshot } from '@/Types/Index'

import { useGameCaptureFlow } from '@/Helpers/Systems/Capture/Index'
import type { usePlayerLocation } from '@/Helpers/Systems/Player/UsePlayerLocation.Hook'
import { useGameWorld } from '@/Helpers/Systems/World/Index'

type UseGameWorldSessionProps = {
  location: ReturnType<typeof usePlayerLocation>
  initialWorldSnapshot: WorldSnapshot | null
}

export function useGameWorldSession({
  location,
  initialWorldSnapshot
}: UseGameWorldSessionProps) {
  const map = useGameWorld({
    location,
    initialWorldSnapshot
  })
  const capture = useGameCaptureFlow({
    removeEncounter: map.removeEncounter
  })

  return {
    map,
    capture
  }
}
