import type { ReactNode } from 'react'

import type { SwipeDirection } from '@/Types'

import type { GameTabOption } from '@/Components/Main/Game/GameTabs'

export type GameSwipeTabPanelProps<Value extends string> = {
  activeTab: Value
  tabs: GameTabOption<Value>[]
  onChange: (tab: Value) => void
  onBoundarySwipe?: (direction: SwipeDirection) => boolean
  renderPage: (
    tab: Value,
    onBoundarySwipe: (direction: SwipeDirection) => boolean
  ) => ReactNode
}
