import type { CSSProperties, ReactNode, TransitionEventHandler } from 'react'

import type { SwipeInteractionState } from '../../../../Types'

export type SwipePagePosition = 'previous' | 'current' | 'next'

export type GameSwipePagesProps<Item> = {
  items: readonly Item[]
  activeIndex: number
  getKey: (item: Item) => string | number
  pageStyle: CSSProperties
  interactionState?: SwipeInteractionState
  targetIndex?: number
  variant?: 'tabs' | 'details'
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  renderPage: (item: Item, position: SwipePagePosition) => ReactNode
}
