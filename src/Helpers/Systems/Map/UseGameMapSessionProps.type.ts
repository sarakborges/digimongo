import type { MutableRefObject } from 'react'

import type { Coordinates } from '../../../Types'
import type { GameMapSessionInitializationOptions } from './GameMapSessionInitializationOptions.type'

export type UseGameMapSessionProps = Omit<
  GameMapSessionInitializationOptions,
  'mapContainer' | 'initialPosition'
> & {
  mapContainerRef: MutableRefObject<HTMLDivElement | null>
  hasInitialPosition: boolean
  initialPosition: Coordinates | null
}
