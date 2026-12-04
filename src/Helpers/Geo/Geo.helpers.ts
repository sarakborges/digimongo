import type { Coordinates, DigimonEncounter } from '../../Types'

import { DORIMON_SPECIES } from '../../Constants/Digimon.constants'
import {
  SPAWN_RADIUS_METERS,
  TEST_TOKEN_COUNT
} from '../../Constants/Game.constants'

export function createRandomEncounters(
  center: Coordinates,
  generation = 0
): DigimonEncounter[] {
  const earthRadius = 6_371_008.8
  const latitude = (center.latitude * Math.PI) / 180
  const longitude = (center.longitude * Math.PI) / 180

  return Array.from({ length: TEST_TOKEN_COUNT }, (_, index) => {
    const distanceMeters = Math.sqrt(Math.random()) * SPAWN_RADIUS_METERS
    const angularDistance = distanceMeters / earthRadius
    const bearing = Math.random() * Math.PI * 2
    const targetLatitude = Math.asin(
      Math.sin(latitude) * Math.cos(angularDistance) +
        Math.cos(latitude) * Math.sin(angularDistance) * Math.cos(bearing)
    )
    const targetLongitude =
      longitude +
      Math.atan2(
        Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(latitude),
        Math.cos(angularDistance) - Math.sin(latitude) * Math.sin(targetLatitude)
      )

    return {
      id: `digimon-encounter-${generation}-${index + 1}`,
      speciesId: DORIMON_SPECIES.id,
      name: DORIMON_SPECIES.name,
      cp: DORIMON_SPECIES.baseCp,
      latitude: (targetLatitude * 180) / Math.PI,
      longitude: (targetLongitude * 180) / Math.PI
    }
  })
}

export function getDistanceInMeters(
  first: Pick<Coordinates, 'latitude' | 'longitude'>,
  second: Pick<Coordinates, 'latitude' | 'longitude'>
): number {
  const earthRadius = 6_371_008.8
  const latitudeDelta = ((second.latitude - first.latitude) * Math.PI) / 180
  const longitudeDelta = ((second.longitude - first.longitude) * Math.PI) / 180
  const firstLatitude = (first.latitude * Math.PI) / 180
  const secondLatitude = (second.latitude * Math.PI) / 180

  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(firstLatitude) *
      Math.cos(secondLatitude) *
      Math.sin(longitudeDelta / 2) ** 2

  const safeHaversine = Math.min(1, Math.max(0, haversine))

  return (
    2 *
    earthRadius *
    Math.atan2(Math.sqrt(safeHaversine), Math.sqrt(1 - safeHaversine))
  )
}

export function offsetCoordinates(
  origin: Coordinates,
  eastMeters: number,
  northMeters: number
): Coordinates {
  const earthRadius = 6_371_008.8
  const latitudeRadians = (origin.latitude * Math.PI) / 180

  return {
    ...origin,
    latitude: origin.latitude + (northMeters / earthRadius) * (180 / Math.PI),
    longitude:
      origin.longitude +
      (eastMeters / (earthRadius * Math.cos(latitudeRadians))) *
        (180 / Math.PI)
  }
}

export function createRadiusPolygon(center: Coordinates, radius: number) {
  const earthRadius = 6_371_008.8
  const angularDistance = radius / earthRadius
  const latitude = (center.latitude * Math.PI) / 180
  const longitude = (center.longitude * Math.PI) / 180
  const coordinates: [number, number][] = []

  for (let step = 0; step <= 64; step += 1) {
    const bearing = (step / 64) * Math.PI * 2
    const targetLatitude = Math.asin(
      Math.sin(latitude) * Math.cos(angularDistance) +
        Math.cos(latitude) * Math.sin(angularDistance) * Math.cos(bearing)
    )
    const targetLongitude =
      longitude +
      Math.atan2(
        Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(latitude),
        Math.cos(angularDistance) - Math.sin(latitude) * Math.sin(targetLatitude)
      )

    coordinates.push([
      (targetLongitude * 180) / Math.PI,
      (targetLatitude * 180) / Math.PI
    ])
  }

  return {
    type: 'Feature' as const,
    properties: {},
    geometry: {
      type: 'Polygon' as const,
      coordinates: [coordinates]
    }
  }
}

export function createPointCollection(
  points: Array<Pick<DigimonEncounter, 'id' | 'latitude' | 'longitude'>>
) {
  return {
    type: 'FeatureCollection' as const,
    features: points.map((point) => ({
      type: 'Feature' as const,
      properties: { id: point.id },
      geometry: {
        type: 'Point' as const,
        coordinates: [point.longitude, point.latitude] as [number, number]
      }
    }))
  }
}
