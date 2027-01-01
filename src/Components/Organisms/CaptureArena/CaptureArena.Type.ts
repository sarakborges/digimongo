import type { PointerEventHandler, RefObject } from 'react'

import type { DigimonSpecies } from '@/Types/Index'

export type CaptureArenaProps = {
  arenaRef: RefObject<HTMLDivElement | null>
  targetRef: RefObject<HTMLDivElement | null>
  feedback: { id: number; type: 'success' | 'error' } | null
  species: DigimonSpecies
  onPointerDown: PointerEventHandler<HTMLDivElement>
}
