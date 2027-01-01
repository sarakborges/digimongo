import { type MutableRefObject, useEffect } from 'react'

import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '@/Types/Index'

import { createPointCollection } from '@/Helpers/Geo/Index'

type UsePlayerMapPositionProps = {
  positionRef: MutableRefObject<Coordinates | null>
  mapRef: MutableRefObject<MapLibreMap | null>
  mapReady: boolean
}

export function usePlayerMapPosition({
  positionRef,
  mapRef,
  mapReady
}: UsePlayerMapPositionProps) {
  useEffect(() => {
    const map = mapRef.current

    if (!map || !mapReady) {
      return
    }

    const playerSource = map.getSource('player-position') as
      GeoJSONSource | undefined

    if (!playerSource) {
      return
    }

    let lastSyncedPosition: Coordinates | null = null

    const syncPlayerPosition = () => {
      const currentPosition = positionRef.current

      if (
        !currentPosition ||
        (lastSyncedPosition &&
          lastSyncedPosition.latitude === currentPosition.latitude &&
          lastSyncedPosition.longitude === currentPosition.longitude)
      ) {
        return
      }

      void playerSource.setData(
        createPointCollection([{ id: 'player', ...currentPosition }])
      )
      lastSyncedPosition = currentPosition
    }

    syncPlayerPosition()
    map.on('move', syncPlayerPosition)

    return () => {
      map.off('move', syncPlayerPosition)
    }
  }, [mapReady, mapRef, positionRef])
}
