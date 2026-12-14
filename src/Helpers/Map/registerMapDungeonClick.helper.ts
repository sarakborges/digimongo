import type { PointOfInterest } from '../../Types'
import { createPointOfInterestMap } from './createPointOfInterestMap.helper'
import { normalizePointCoordinates } from './normalizePointCoordinates.helper'
import { normalizePointTags } from './normalizePointTags.helper'
import type { Map as MapLibreMap } from 'maplibre-gl'

type RegisterMapDungeonClickOptions = {
  map: MapLibreMap
  poiMap: ReturnType<typeof createPointOfInterestMap>
  consumeClickSuppression: () => boolean
  isDisposed: () => boolean
  canInteract: () => boolean
  onSelect: (dungeon: PointOfInterest) => void
}

export function registerMapDungeonClick({
  map,
  poiMap,
  consumeClickSuppression,
  isDisposed,
  canInteract,
  onSelect
}: RegisterMapDungeonClickOptions) {
  map.on('click', 'dungeon-marker', async (event) => {
    if (
      consumeClickSuppression() ||
      !canInteract() ||
      map.queryRenderedFeatures(event.point, {
        layers: ['player-position-marker']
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

    const dungeonProperties = feature.properties ?? {}
    const poiId = String(dungeonProperties.poiId ?? '')

    if (!poiId) {
      return
    }

    let poiCollection = poiMap.getCollection()

    if (!poiCollection) {
      await poiMap.load()
      poiCollection = poiMap.getCollection()
    }

    if (isDisposed() || !canInteract()) {
      return
    }

    const poiFeature = poiCollection?.features.find(
      (item) => String(item.properties?.id ?? item.id ?? '') === poiId
    )
    const poiProperties = poiFeature?.properties ?? {}
    const poiCoordinates =
      normalizePointCoordinates(poiProperties.originalCoordinates) ??
      (poiFeature?.geometry?.type === 'Point'
        ? normalizePointCoordinates(poiFeature.geometry.coordinates)
        : null) ??
      normalizePointCoordinates(feature.geometry.coordinates)

    if (!poiCoordinates) {
      return
    }

    const imageUrl =
      typeof poiProperties.imageUrl === 'string' && poiProperties.imageUrl
        ? poiProperties.imageUrl
        : typeof dungeonProperties.imageUrl === 'string' &&
            dungeonProperties.imageUrl
          ? dungeonProperties.imageUrl
          : undefined

    onSelect({
      id: String(poiProperties.id ?? poiId),
      name: String(
        poiProperties.name ?? dungeonProperties.poiName ?? 'Unnamed POI'
      ),
      category: String(
        poiProperties.category ?? dungeonProperties.poiCategory ?? 'other'
      ),
      categoryValue: String(
        poiProperties.categoryValue ??
          dungeonProperties.poiCategoryValue ??
          'point'
      ),
      available: poiProperties.available === true,
      osmUrl: String(poiProperties.osmUrl ?? ''),
      ...(imageUrl ? { imageUrl } : {}),
      latitude: poiCoordinates[1],
      longitude: poiCoordinates[0],
      tags: normalizePointTags(poiProperties.tags)
    })
  })
}
