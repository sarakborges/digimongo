import { useEffect } from 'react'

import type { UseGameMapSessionProps } from './UseGameMapSessionProps.type'
import { initializeGameMapSession } from './initializeGameMapSession.helper'

export function useGameMapSession({
  mapContainerRef,
  hasInitialPosition,
  initialPosition,
  ...options
}: UseGameMapSessionProps) {
  useEffect(() => {
    const mapContainer = mapContainerRef.current

    if (!hasInitialPosition || !initialPosition || !mapContainer) return

    options.setPointsOfInterestReady(false)

    return initializeGameMapSession({
      ...options,
      mapContainer,
      initialPosition
    })
  }, [hasInitialPosition, options.canInteractWithWorld])
}
