import type { UseGameWorldSessionProps } from './UseGameWorldSession.Type'

import { useGameCaptureFlow } from '@/Helpers/Systems/Capture/Index'
import { useGameWorld } from '@/Helpers/Systems/World/Index'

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
