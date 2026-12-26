import { useEffect, useRef, useState } from 'react'
import type { MutableRefObject } from 'react'
import type { Map as MapLibreMap } from 'maplibre-gl'

import { applyPointOfInterestCooldowns } from './applyPointOfInterestCooldowns.helper'
import { handlePointOfInterestSourceData } from './handlePointOfInterestSourceData.helper'
import type { PointOfInterestCooldownState } from './PointOfInterestCooldownState.type'

type UsePointOfInterestCooldownsProps = {
  mapRef: MutableRefObject<MapLibreMap | null>
  mapReady: boolean
  cooldowns: Record<string, number>
}

export function usePointOfInterestCooldowns({
  mapRef,
  mapReady,
  cooldowns
}: UsePointOfInterestCooldownsProps) {
  const [cooldownRefresh, setCooldownRefresh] = useState(0)
  const expirationTimeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const map = mapRef.current

    if (!mapReady || !map) return

    const state: PointOfInterestCooldownState = {
      map,
      cooldowns,
      expirationTimeoutRef,
      setCooldownRefresh
    }
    const sourceDataListener = handlePointOfInterestSourceData.bind(
      null,
      state
    )

    map.on('sourcedata', sourceDataListener)

    if (map.isSourceLoaded('pois')) {
      applyPointOfInterestCooldowns(state)
    }

    return () => {
      map.off('sourcedata', sourceDataListener)

      if (expirationTimeoutRef.current !== undefined) {
        window.clearTimeout(expirationTimeoutRef.current)
        expirationTimeoutRef.current = undefined
      }
    }
  }, [mapReady, mapRef, cooldowns, cooldownRefresh])
}
