import type { MutableRefObject } from 'react'

import type { Coordinates, DigimonEncounter } from '@/Types/Index'

export type UseGameMapProps = {
  initialPosition: Coordinates | null
  positionRef: MutableRefObject<Coordinates | null>
  tokensRef: MutableRefObject<DigimonEncounter[]>
  canInteractWithWorld: () => boolean
}
