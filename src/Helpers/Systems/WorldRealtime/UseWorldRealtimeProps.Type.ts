import type { Coordinates, WorldSnapshot } from '@/Types/Index'

export type UseWorldRealtimeProps = {
  enabled: boolean
  position: Coordinates | null
  onWorldSnapshot: (snapshot: WorldSnapshot) => void
}
