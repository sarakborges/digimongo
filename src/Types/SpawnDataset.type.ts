import type { SpawnContext } from './SpawnContext.type'
import type { SpawnInstance } from './SpawnInstance.type'
import type { SpawnModifier } from './SpawnModifier.type'
import type { SpawnPoint } from './SpawnPoint.type'
import type { SpawnPool } from './SpawnPool.type'
import type { SpawnProfile } from './SpawnProfile.type'

export type SpawnDataManifest = {
  schemaVersion: number
  datasetVersion: number
  files: {
    spawnPoints: string
    habitats: string
    nests: string
    profiles: string
    pools: string
    modifiers: string
  }
}

export type SpawnPointFeatureCollection = {
  type: 'FeatureCollection'
  features: Array<{
    type: 'Feature'
    properties: Omit<SpawnPoint, 'latitude' | 'longitude'>
    geometry: {
      type: 'Point'
      coordinates: [number, number]
    }
  }>
}

export type SpawnPosition = [number, number] | [number, number, number]

export type SpawnAreaGeometry =
  | {
      type: 'Polygon'
      coordinates: SpawnPosition[][]
    }
  | {
      type: 'MultiPolygon'
      coordinates: SpawnPosition[][][]
    }

export type SpawnAreaFeatureCollection = {
  type: 'FeatureCollection'
  features: Array<{
    type: 'Feature'
    properties: {
      id: string
      name?: string
    }
    geometry: SpawnAreaGeometry
  }>
}

export type SpawnDataset = {
  version: number
  spawnPoints: SpawnPoint[]
  habitats: SpawnAreaFeatureCollection
  nests: SpawnAreaFeatureCollection
  profiles: SpawnProfile[]
  pools: SpawnPool[]
  modifiers: SpawnModifier[]
}

export type SpawnPlayerEncounter = {
  encounter: import('./DigimonEncounter.type').DigimonEncounter
  expiresAt: number
}

export type SpawnPlayerState = {
  encounters: Record<string, SpawnPlayerEncounter>
  dismissed: Record<string, number>
}
