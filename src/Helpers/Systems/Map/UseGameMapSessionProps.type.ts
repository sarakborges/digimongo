import type { MutableRefObject } from 'react'

import type { GameMapSessionInitializationOptions } from './GameMapSessionInitializationOptions.type'

export type UseGameMapSessionProps = Omit<
  GameMapSessionInitializationOptions,
  'mapContainer'
> & {
  mapContainerRef: MutableRefObject<HTMLDivElement | null>
  hasInitialPosition: boolean
}
