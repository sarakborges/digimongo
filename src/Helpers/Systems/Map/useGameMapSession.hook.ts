import { useEffect } from 'react'

import { initializeGameMapSession } from './InitializeGameMapSession.Helper'
import type { UseGameMapSessionProps } from './UseGameMapSessionProps.Type'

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
