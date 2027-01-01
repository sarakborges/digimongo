import type { DigimonEncounter } from '@/Types/Index'

export function createPointCollection(
  points: Array<
    Pick<DigimonEncounter, 'id' | 'latitude' | 'longitude'> &
      Partial<Pick<DigimonEncounter, 'speciesId'>>
  >
) {
  return {
    type: 'FeatureCollection' as const,
    features: points.map((point) => ({
      type: 'Feature' as const,
      properties: {
        id: point.id,
        ...(point.speciesId ? { speciesId: point.speciesId } : {})
      },
      geometry: {
        type: 'Point' as const,
        coordinates: [point.longitude, point.latitude] as [number, number]
      }
    }))
  }
}
