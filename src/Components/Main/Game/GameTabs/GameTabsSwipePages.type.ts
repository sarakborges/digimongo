import type { CSSProperties, ReactNode, TransitionEventHandler } from 'react'

import type { SwipeInteractionState } from '../../../../Types'

export type GameTabsSwipePagesProps<T extends string> = {
  activeTab: T
  tabValues: readonly T[]
  pageStyle: CSSProperties
  interactionState?: SwipeInteractionState
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  renderTab: (tab: T) => ReactNode
}
