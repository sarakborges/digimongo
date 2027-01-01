import type { MutableRefObject } from 'react'

import type { GameMapSessionInitializationOptions } from './GameMapSessionInitializationOptions.Type'

import type { Coordinates } from '@/Types/Index'

export type UseGameMapSessionProps = Omit<
  GameMapSessionInitializationOptions,
  'mapContainer' | 'initialPosition'
> & {
  mapContainerRef: MutableRefObject<HTMLDivElement | null>
  hasInitialPosition: boolean
  initialPosition: Coordinates | null
}
