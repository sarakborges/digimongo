import type { RefObject } from 'react'

import type { DigimonMovementPattern } from '@/Types/Index'

export type CaptureTargetProps = {
  targetRef: RefObject<HTMLDivElement | null>
  width: number
  height: number
  movementPatterns: DigimonMovementPattern[]
  image?: string
}
