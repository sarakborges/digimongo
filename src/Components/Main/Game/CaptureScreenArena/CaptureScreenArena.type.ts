import type { PointerEventHandler, RefObject } from 'react'

import type { DigimonMovementPattern } from '../../../../Types'

export type CaptureScreenArenaProps = {
  arenaRef: RefObject<HTMLDivElement | null>
  targetRef: RefObject<HTMLDivElement | null>
  feedback: { id: number; type: 'success' | 'error' } | null
  hitboxWidth: number
  hitboxHeight: number
  movementPatterns: DigimonMovementPattern[]
  image?: string
  onPointerDown: PointerEventHandler<HTMLDivElement>
}
