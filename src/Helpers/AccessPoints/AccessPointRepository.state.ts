import type { AccessPointRepositoryState } from './AccessPointRepositoryState.type'

export const accessPointRepositoryState: AccessPointRepositoryState = {
  memoryCache: new Map(),
  inFlightCells: new Map(),
  database: null,
  initialization: null
}
