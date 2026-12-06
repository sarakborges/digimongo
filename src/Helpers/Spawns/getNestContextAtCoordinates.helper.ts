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

type Position = readonly number[]
type Ring = readonly Position[]
type Polygon = readonly Ring[]

function getPolygons(geometry: SpawnAreaGeometry): readonly Polygon[] {
  if (geometry.type === 'Polygon') {
    return [geometry.coordinates]
  }

  return geometry.coordinates
}

function isPointInRing(
  longitude: number,
  latitude: number,
  ring: Ring
): boolean {
  let inside = false

  for (let index = 0; index < ring.length; index += 1) {
    const previousIndex = index === 0 ? ring.length - 1 : index - 1
    const currentPoint = ring[index]
    const previousPoint = ring[previousIndex]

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

    const crossesLatitude =
      (currentLatitude > latitude) !== (previousLatitude > latitude)
    const crossingLongitude =
      ((previousLongitude - currentLongitude) *
        (latitude - currentLatitude)) /
        (previousLatitude - currentLatitude) +
      currentLongitude

    if (crossesLatitude && longitude < crossingLongitude) {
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
  for (const rings of getPolygons(geometry)) {
    const outerRing = rings[0]

    if (!outerRing || !isPointInRing(longitude, latitude, outerRing)) {
      continue
    }

    const isInHole = rings
      .slice(1)
      .some((hole) => isPointInRing(longitude, latitude, hole))

    if (!isInHole) {
      return true
    }
  }

  return false
}

function getGeometryBoundsArea(geometry: SpawnAreaGeometry): number {
  let west = Number.POSITIVE_INFINITY
  let east = Number.NEGATIVE_INFINITY
  let south = Number.POSITIVE_INFINITY
  let north = Number.NEGATIVE_INFINITY

  for (const polygon of getPolygons(geometry)) {
    for (const ring of polygon) {
      for (const [longitude, latitude] of ring) {
        if (longitude === undefined || latitude === undefined) {
          continue
        }

        west = Math.min(west, longitude)
        east = Math.max(east, longitude)
        south = Math.min(south, latitude)
        north = Math.max(north, latitude)
      }
    }
  }

  if (!Number.isFinite(west) || !Number.isFinite(south)) {
    return Number.POSITIVE_INFINITY
  }

  return (east - west) * (north - south)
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
