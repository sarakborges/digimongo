import type { PointerEventHandler, RefObject } from 'react'

import type { DigimonSpecies } from '@/Types'

export type CaptureScreenArenaProps = {
  arenaRef: RefObject<HTMLDivElement | null>
  targetRef: RefObject<HTMLDivElement | null>
  feedback: { id: number; type: 'success' | 'error' } | null
  species: DigimonSpecies
  onPointerDown: PointerEventHandler<HTMLDivElement>
}
