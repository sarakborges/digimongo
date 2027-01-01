import type { SpawnPolygon } from './SpawnGeometry.Type'

import type { SpawnAreaGeometry } from '@/Types/Index'

export function getPolygons(
  geometry: SpawnAreaGeometry
): readonly SpawnPolygon[] {
  if (geometry.type === 'Polygon') {
    return [geometry.coordinates]
  }

  return geometry.coordinates
}
