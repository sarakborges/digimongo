import type { SpawnDataManifest } from '../../../Types'
import { SPAWN_DATA_SCHEMA_VERSION } from '../../../Constants/SpawnData.constants'
import { requireRecord } from './requireRecord.helper'
import { requireString } from './requireString.helper'

export function parseSpawnDataManifest(value: unknown): SpawnDataManifest {
  const manifest = requireRecord(value, 'manifest')
  const files = requireRecord(manifest.files, 'manifest.files')
  const schemaVersion = manifest.schemaVersion
  const datasetVersion = manifest.datasetVersion

  if (schemaVersion !== SPAWN_DATA_SCHEMA_VERSION) {
    throw new Error(
      `Unsupported spawn data schema version: ${String(schemaVersion)}.`
    )
  }

  if (!Number.isInteger(datasetVersion) || Number(datasetVersion) < 1) {
    throw new Error(
      'Invalid spawn data: datasetVersion must be a positive integer.'
    )
  }

  return {
    schemaVersion,
    datasetVersion: Number(datasetVersion),
    files: {
      spawnPoints: requireString(files.spawnPoints, 'files.spawnPoints'),
      habitats: requireString(files.habitats, 'files.habitats'),
      nests: requireString(files.nests, 'files.nests'),
      profiles: requireString(files.profiles, 'files.profiles'),
      pools: requireString(files.pools, 'files.pools'),
      modifiers: requireString(files.modifiers, 'files.modifiers'),
      nestPools: requireString(files.nestPools, 'files.nestPools')
    }
  }
}

