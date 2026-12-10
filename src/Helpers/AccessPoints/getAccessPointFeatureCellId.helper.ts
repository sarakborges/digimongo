import { S2CellId, S2LatLng } from 'nodes2ts'

import type { AccessPointFeature } from '../../Types/AccessPointFeature.type'
import { ACCESS_POINT_S2_LEVEL } from '../../Constants/AccessPoints.constants'

export function getAccessPointFeatureCellId(
  feature: AccessPointFeature
): string | null {
  const coordinates =
    feature.properties.originalCoordinates ?? feature.geometry.coordinates
  const [longitude, latitude] = coordinates

  if (
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    Math.abs(latitude) > 90 ||
    Math.abs(longitude) > 180
  ) {
    return null
  }

  return S2CellId.fromPoint(
    S2LatLng.fromDegrees(latitude, longitude).toPoint()
  )
    .parentL(ACCESS_POINT_S2_LEVEL)
    .toToken()
}
