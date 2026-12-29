import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonDetailsAction
} from '@/Types'

export type DigimonDetailsCarouselProps = {
  pages: CapturedDigimon[]
  activeIndex: number
  pageStyle: CSSProperties
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  onAction: (action: DigimonDetailsAction) => Promise<boolean>
}
