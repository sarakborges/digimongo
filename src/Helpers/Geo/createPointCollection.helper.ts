import type { DigimonEncounter } from '../../Types'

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
