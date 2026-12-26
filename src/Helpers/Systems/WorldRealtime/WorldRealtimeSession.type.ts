import type { Coordinates, WorldSnapshot } from '../../../Types'

export type WorldRealtimeSession = {
  baseUrl: string
  positionRef: { current: Coordinates | null }
  onWorldSnapshotRef: { current: (snapshot: WorldSnapshot) => void }
  active: boolean
  socket: WebSocket | null
  reconnectTimeout: number | null
  positionInterval: number | null
  reconnectDelay: number
  authenticated: boolean
  hasAnnouncedBootstrapSnapshot: boolean
}
