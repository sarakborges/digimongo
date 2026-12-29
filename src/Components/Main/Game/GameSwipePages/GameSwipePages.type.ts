import type { CSSProperties, ReactNode, TransitionEventHandler } from 'react'

import type { SwipePagePosition } from '@/Components/Main/Game/GameSwipePages/SwipePagePosition.type'

export type GameSwipePagesProps<Item> = {
  items: readonly Item[]
  activeIndex: number
  pageStyle: CSSProperties
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  renderPage: (item: Item, position: SwipePagePosition) => ReactNode
}
