import type { MutableRefObject } from 'react'

import type {
  Coordinates,
  DigimonEncounter,
  PointOfInterest
} from '../../Types'
import { getDistanceInMeters } from '../Geo'
import { getMarkerHit } from './getMarkerHit.helper'
import { getTopmostMapInteractionLayer } from './getTopmostMapInteractionLayer.helper'
import { normalizePointCoordinates } from './normalizePointCoordinates.helper'
import { normalizePointTags } from './normalizePointTags.helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

import { SPAWN_RADIUS_METERS } from '../../Constants/Game.constants'

type RegisterMapPointOfInterestClickOptions = {
  map: MapLibreMap
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  isClickSuppressed: () => boolean
  canInteract: () => boolean
  onSelect: (point: PointOfInterest) => void
}

export function registerMapPointOfInterestClick({
  map,
  positionRef,
  tokensRef,
  isClickSuppressed,
  canInteract,
  onSelect
}: RegisterMapPointOfInterestClickOptions) {
  map.on('click', (event) => {
    const currentPosition = positionRef.current
    const clickPoint: [number, number] = [event.point.x, event.point.y]

    if (
      isClickSuppressed() ||
      !canInteract() ||
      !currentPosition ||
      getMarkerHit(map, clickPoint, currentPosition, tokensRef.current) ===
        'token' ||
      getTopmostMapInteractionLayer(map, event.point) !== 'poi-marker'
    ) {
      return
    }

    const feature = map
      .queryRenderedFeatures(event.point, { layers: ['poi-marker'] })
      .find((item) => item.geometry.type === 'Point')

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

    if (
      id === undefined ||
      id === null ||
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
      ...(typeof properties.imageLicense === 'string' &&
      properties.imageLicense
        ? { imageLicense: properties.imageLicense }
        : {}),
      ...(typeof properties.imageLicenseUrl === 'string' &&
      properties.imageLicenseUrl
        ? { imageLicenseUrl: properties.imageLicenseUrl }
        : {}),
      ...(typeof properties.imagePageUrl === 'string' &&
      properties.imagePageUrl
        ? { imagePageUrl: properties.imagePageUrl }
        : {}),
      latitude,
      longitude,
      tags: normalizePointTags(properties.tags)
    })
  })
}
