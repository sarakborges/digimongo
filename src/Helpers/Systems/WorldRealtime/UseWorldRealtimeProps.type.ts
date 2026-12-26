import type { Coordinates, WorldSnapshot } from '../../../Types'

export type UseWorldRealtimeProps = {
  enabled: boolean
  position: Coordinates | null
  onWorldSnapshot: (snapshot: WorldSnapshot) => void
}
