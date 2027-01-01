import type { AccessPointRepositoryState } from './AccessPointRepositoryState.Type'

export const accessPointRepositoryState: AccessPointRepositoryState = {
  memoryCache: new Map(),
  inFlightCells: new Map(),
  database: null,
  initialization: null
}
