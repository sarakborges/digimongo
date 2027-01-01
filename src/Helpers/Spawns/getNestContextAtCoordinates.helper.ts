import { getNestMigrationWindow } from './GetNestMigrationWindow.Helper'
import { resolveNestSpecies } from './ResolveNestSpecies.Helper'

import type {
  SpawnAreaFeatureCollection,
  SpawnContext,
  SpawnPool
} from '@/Types/Index'

import { geometryContainsPoint } from '@/Helpers/Spawns/Geometry/GeometryContainsPoint.Helper'
import { getGeometryBoundsArea } from '@/Helpers/Spawns/Geometry/GetGeometryBoundsArea.Helper'

type Coordinates = {
  latitude: number
  longitude: number
}

type GetNestContextOptions = {
  nests: SpawnAreaFeatureCollection
  nestPools: readonly SpawnPool[]
  coordinates: Coordinates
  currentTime: number
}

export function getNestContextAtCoordinates({
  nests,
  nestPools,
  coordinates,
  currentTime
}: GetNestContextOptions): SpawnContext {
  const migrationWindow = getNestMigrationWindow(currentTime)
  const poolById = new Map<string, SpawnPool>()

  for (const pool of nestPools) {
    if (!pool.id.trim() || poolById.has(pool.id)) {
      throw new Error('Nest pools must have unique, non-empty IDs.')
    }

    poolById.set(pool.id, pool)
  }

  const containingNests = nests.features
    .filter((feature) =>
      geometryContainsPoint(
        feature.geometry,
        coordinates.longitude,
        coordinates.latitude
      )
    )
    .sort((first, second) => {
      const areaDifference =
        getGeometryBoundsArea(first.geometry) -
        getGeometryBoundsArea(second.geometry)

      return (
        areaDifference ||
        first.properties.id.localeCompare(second.properties.id)
      )
    })

  const nest = containingNests[0]

  if (!nest) {
    return {}
  }

  const poolId = nest.properties.migrationPoolId

  if (!poolId) {
    throw new Error(`Nest "${nest.properties.id}" has no migration pool ID.`)
  }

  const pool = poolById.get(poolId)

  if (!pool) {
    throw new Error(`Nest migration pool "${poolId}" was not found.`)
  }

  const nestSpeciesId = resolveNestSpecies({
    nestId: nest.properties.id,
    pool,
    migrationStartsAt: migrationWindow.startsAt
  })

  if (!nestSpeciesId) {
    return {}
  }

  return {
    nestId: nest.properties.id,
    nestSpeciesId,
    nestMigrationStartsAt: migrationWindow.startsAt
  }
}
