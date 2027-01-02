import type { CSSProperties, TransitionEventHandler } from 'react'

import type {
  CapturedDigimon,
  DigimonDetailsCarouselAction
} from '@/Types/Index'

export type DigimonDetailsCarouselProps = {
  pages: CapturedDigimon[]
  activeIndex: number
  pageStyle: CSSProperties
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  onAction: (action: DigimonDetailsCarouselAction) => Promise<boolean>
}
