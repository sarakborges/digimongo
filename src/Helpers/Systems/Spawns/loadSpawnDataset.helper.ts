import type { SpawnDataset } from '../../../Types'
import { fetchSpawnDataJson } from './fetchSpawnDataJson.helper'
import { parseSpawnAreaCollection } from './parseSpawnAreaCollection.helper'
import { parseSpawnDataManifest } from './parseSpawnDataManifest.helper'
import { parseSpawnPoints } from './parseSpawnPoints.helper'
import { requireArray } from './requireArray.helper'

export async function loadSpawnDataset(): Promise<SpawnDataset> {
  const manifest = parseSpawnDataManifest(
    await fetchSpawnDataJson('manifest.json')
  )
  const [
    spawnPointsData,
    habitatsData,
    nestsData,
    profilesData,
    poolsData,
    modifiersData,
    nestPoolsData
  ] = await Promise.all([
    fetchSpawnDataJson(manifest.files.spawnPoints),
    fetchSpawnDataJson(manifest.files.habitats),
    fetchSpawnDataJson(manifest.files.nests),
    fetchSpawnDataJson(manifest.files.profiles),
    fetchSpawnDataJson(manifest.files.pools),
    fetchSpawnDataJson(manifest.files.modifiers),
    fetchSpawnDataJson(manifest.files.nestPools)
  ])

  return {
    version: manifest.datasetVersion,
    spawnPoints: parseSpawnPoints(spawnPointsData),
    habitats: parseSpawnAreaCollection(habitatsData, 'habitats'),
    nests: parseSpawnAreaCollection(nestsData, 'nests'),
    profiles: requireArray(
      profilesData,
      'profiles'
    ) as SpawnDataset['profiles'],
    pools: requireArray(poolsData, 'pools') as SpawnDataset['pools'],
    modifiers: requireArray(
      modifiersData,
      'modifiers'
    ) as SpawnDataset['modifiers'],
    nestPools: requireArray(
      nestPoolsData,
      'nestPools'
    ) as SpawnDataset['nestPools']
  }
}
