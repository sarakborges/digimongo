import type { AccessPointFeature } from '../../Types/AccessPointFeature.type'

export type AccessPointRepositoryState = {
  memoryCache: Map<string, AccessPointFeature[]>
  inFlightCells: Map<string, Promise<void>>
  database: IDBDatabase | null
  initialization: Promise<void> | null
}
