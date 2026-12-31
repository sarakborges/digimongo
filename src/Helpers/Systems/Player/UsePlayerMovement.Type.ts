import type {
  Dispatch,
  MutableRefObject,
  SetStateAction
} from 'react'

import type { Coordinates } from '../../../Types'
import type { Map as MapLibreMap } from 'maplibre-gl'

export type UsePlayerMovementProps = {
  mapRef: MutableRefObject<MapLibreMap | null>
  mapReady: boolean
  positionRef: MutableRefObject<Coordinates | null>
  setPosition: Dispatch<SetStateAction<Coordinates | null>>
  joystickInputRef: MutableRefObject<{ x: number; y: number }>
}
