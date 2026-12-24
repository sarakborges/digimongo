import type { CSSProperties, ReactNode, TransitionEventHandler } from 'react'

export type GameTabsSwipePagesProps<T extends string> = {
  activeTab: T
  tabValues: readonly T[]
  pageStyle: CSSProperties
  interactionState?: 'dragging' | 'settling'
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
  renderTab: (tab: T) => ReactNode
}
