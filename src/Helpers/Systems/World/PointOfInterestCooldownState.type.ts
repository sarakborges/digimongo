import type { Dispatch, MutableRefObject, SetStateAction } from 'react'

import type { Map as MapLibreMap } from 'maplibre-gl'

export type PointOfInterestCooldownState = {
  map: MapLibreMap
  cooldowns: Record<string, number>
  expirationTimeoutRef: MutableRefObject<number | undefined>
  setCooldownRefresh: Dispatch<SetStateAction<number>>
}
