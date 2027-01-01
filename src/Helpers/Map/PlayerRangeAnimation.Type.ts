import type { MutableRefObject } from 'react'

import type { Map as MapLibreMap } from 'maplibre-gl'

import type { Coordinates } from '@/Types/Index'

export type StartPlayerRangeAnimationOptions = {
  map: MapLibreMap
  initialPosition: Coordinates
  positionRef: MutableRefObject<Coordinates | null>
  isDisposed: () => boolean
  canInteractWithWorld: () => boolean
  isDungeonMapReady: () => boolean
  shouldUpdateNearbyPoints: (position: Coordinates) => boolean
  updateNearbyPoints: (position: Coordinates) => Promise<void>
}

export type PlayerRangeAnimationState = StartPlayerRangeAnimationOptions & {
  mapContainer: HTMLElement
  prefersReducedMotion: boolean
  lastFrame: number
  animationFrame: number | null
  nearbyPointsUpdatePending: boolean
  animationStartedAt: number
  visibilityObserver: MutationObserver | null
}
