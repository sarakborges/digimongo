import type { DigimonEncounter } from './DigimonEncounter.type'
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
    nestPools: string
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
      habitatId?: string
      sourceType?: string
      sourceId?: number
      migrationPoolId?: string
      tags?: Record<string, string>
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
  nestPools: SpawnPool[]
}

export type SpawnPlayerEncounter = {
  encounter: Omit<DigimonEncounter, 'fastAttack' | 'chargedAttack'> & {
    fastAttackId: string
    chargedAttackId: string
  }
  expiresAt: number
}

export type SpawnPlayerState = {
  encounters: Record<string, SpawnPlayerEncounter>
  dismissed: Record<string, number>
}
