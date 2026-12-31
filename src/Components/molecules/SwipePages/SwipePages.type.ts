import type { CSSProperties, ReactNode, TransitionEventHandler } from 'react'

import type { SwipePagePosition } from '@/Components/molecules/SwipePages/SwipePagePosition.type'

export type SwipePagesProps<Item> = {
  items: readonly Item[]
  activeIndex: number
  pageStyle: CSSProperties
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  renderPage: (item: Item, position: SwipePagePosition) => ReactNode
}
