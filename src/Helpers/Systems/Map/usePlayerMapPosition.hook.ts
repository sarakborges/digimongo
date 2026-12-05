import { type MutableRefObject, useEffect } from 'react'

import type { Coordinates } from '../../../Types'
import { createPointCollection } from '../../Geo'
import type { GeoJSONSource, Map as MapLibreMap } from 'maplibre-gl'

type UsePlayerMapPositionProps = {
  position: Coordinates | null
  mapRef: MutableRefObject<MapLibreMap | null>
  mapReady: boolean
}

export function usePlayerMapPosition({
  position,
  mapRef,
  mapReady
}: UsePlayerMapPositionProps) {
  useEffect(() => {
    const map = mapRef.current

    if (!map || !mapReady || !position) {
      return
    }

    const playerSource = map.getSource('player-position') as
      GeoJSONSource | undefined

    playerSource?.setData(
      createPointCollection([{ id: 'player', ...position }])
    )
  }, [mapReady, position, mapRef])
}
