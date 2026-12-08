import type { SpawnAreaGeometry } from '../../../Types'
import type { SpawnPolygon } from './SpawnGeometry.type'

export function getPolygons(
  geometry: SpawnAreaGeometry
): readonly SpawnPolygon[] {
  if (geometry.type === 'Polygon') {
    return [geometry.coordinates]
  }

  return geometry.coordinates
}
