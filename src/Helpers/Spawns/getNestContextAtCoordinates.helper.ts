import type {
  SpawnAreaFeatureCollection,
  SpawnAreaGeometry,
  SpawnContext,
  SpawnPool
} from '../../Types'
import { getNestMigrationWindow } from './getNestMigrationWindow.helper'
import { resolveNestSpecies } from './resolveNestSpecies.helper'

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

function isPointInRing(
  longitude: number,
  latitude: number,
  ring: readonly (readonly number[])[]
): boolean {
  let inside = false

  for (
    let index = 0, previous = ring.length - 1;
    index < ring.length;
    previous = index++
  ) {
    const currentPoint = ring[index]
    const previousPoint = ring[previous]

    if (!currentPoint || !previousPoint) {
      continue
    }

    const [currentLongitude, currentLatitude] = currentPoint
    const [previousLongitude, previousLatitude] = previousPoint

    if (
      currentLongitude === undefined ||
      currentLatitude === undefined ||
      previousLongitude === undefined ||
      previousLatitude === undefined
    ) {
      continue
    }

    if (
      (currentLatitude > latitude) !== (previousLatitude > latitude) &&
      longitude <
        ((previousLongitude - currentLongitude) *
          (latitude - currentLatitude)) /
          (previousLatitude - currentLatitude) +
          currentLongitude
    ) {
      inside = !inside
    }
  }

  return inside
}

function geometryContainsPoint(
  geometry: SpawnAreaGeometry,
  longitude: number,
  latitude: number
): boolean {
  const polygons =
    geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates

  return polygons.some((rings) => {
    const [outerRing, ...holes] = rings

    return Boolean(
      outerRing &&
        isPointInRing(longitude, latitude, outerRing) &&
        !holes.some((hole) => isPointInRing(longitude, latitude, hole))
    )
  })
}

function getGeometryBoundsArea(geometry: SpawnAreaGeometry): number {
  const polygons =
    geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates
  const coordinates = polygons.flat(2)
  const longitudes = coordinates.map(([longitude]) => longitude)
  const latitudes = coordinates.map(([, latitude]) => latitude)

  if (longitudes.length === 0 || latitudes.length === 0) {
    return Number.POSITIVE_INFINITY
  }

  return (
    (Math.max(...longitudes) - Math.min(...longitudes)) *
    (Math.max(...latitudes) - Math.min(...latitudes))
  )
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
