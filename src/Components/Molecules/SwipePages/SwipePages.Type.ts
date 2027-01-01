import type { CSSProperties, ReactNode, TransitionEventHandler } from 'react'

import type { SwipePagePosition } from './SwipePagePosition.Type'

export type SwipePagesProps<Item> = {
  items: readonly Item[]
  activeIndex: number
  pageStyle: CSSProperties
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  renderPage: (item: Item, position: SwipePagePosition) => ReactNode
}
