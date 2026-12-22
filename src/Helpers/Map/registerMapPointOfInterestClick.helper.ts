import type { Coordinates, PointOfInterest } from '../../Types'
import { getDistanceInMeters } from '../Geo'
import { normalizePointCoordinates } from './normalizePointCoordinates.helper'
import { normalizePointTags } from './normalizePointTags.helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'

type RegisterMapPointOfInterestClickOptions = {
  map: MapLibreMap
  positionRef: { current: Coordinates | null }
  isClickSuppressed: () => boolean
  canInteract: () => boolean
  onSelect: (point: PointOfInterest) => void
}

export function registerMapPointOfInterestClick({
  map,
  positionRef,
  isClickSuppressed,
  canInteract,
  onSelect
}: RegisterMapPointOfInterestClickOptions) {
  map.on('click', 'poi-marker', (event) => {
    if (
      isClickSuppressed() ||
      !canInteract() ||
      map.queryRenderedFeatures(event.point, {
        layers: [
          'spawn-token-art',
          'spawn-token-fallback-outline',
          'spawn-token-fallback-body',
          'spawn-token-fallback-core',
          'dungeon-marker'
        ]
      }).length > 0
    ) {
      return
    }

    const feature = event.features?.find(
      (item) => item.geometry.type === 'Point'
    )

    if (!feature || feature.geometry.type !== 'Point') {
      return
    }

    const properties = feature.properties ?? {}
    const originalCoordinates = normalizePointCoordinates(
      properties.originalCoordinates
    )
    const [longitude, latitude] =
      originalCoordinates ?? feature.geometry.coordinates
    const id = properties.id ?? feature.id
    const currentPosition = positionRef.current

    if (
      id === undefined ||
      id === null ||
      !currentPosition ||
      getDistanceInMeters(currentPosition, { latitude, longitude }) >
        SPAWN_RADIUS_METERS
    ) {
      return
    }

    onSelect({
      id: String(id),
      name: String(properties.name ?? 'Unnamed POI'),
      category: String(properties.category ?? 'other'),
      categoryValue: String(properties.categoryValue ?? 'point'),
      available: properties.available === true,
      osmUrl: String(properties.osmUrl ?? ''),
      ...(typeof properties.imageUrl === 'string' && properties.imageUrl
        ? { imageUrl: properties.imageUrl }
        : {}),
      ...(typeof properties.imageAttribution === 'string' &&
      properties.imageAttribution
        ? { imageAttribution: properties.imageAttribution }
        : {}),
      ...(typeof properties.imageLicense === 'string' && properties.imageLicense
        ? { imageLicense: properties.imageLicense }
        : {}),
      ...(typeof properties.imageLicenseUrl === 'string' &&
      properties.imageLicenseUrl
        ? { imageLicenseUrl: properties.imageLicenseUrl }
        : {}),
      ...(typeof properties.imagePageUrl === 'string' && properties.imagePageUrl
        ? { imagePageUrl: properties.imagePageUrl }
        : {}),
      latitude,
      longitude,
      tags: normalizePointTags(properties.tags)
    })
  })
}
