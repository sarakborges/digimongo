import type { ReactNode } from 'react'

import type { SwipeDirection } from '@/Types'

import type { GameScreenContentPanelProps } from '@/Components/Main/Game/GameScreenContentPanel/GameScreenContentPanel.type'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'

export type GameSwipeTabPanelProps<Value extends string> = {
  activeTab: Value
  tabs: GameTabOption<Value>[]
  ariaLabel: string
  onChange: (tab: Value) => void
  onTabSelect?: (tab: Value) => void
  onBoundarySwipe?: (direction: SwipeDirection) => boolean
  renderPage: (
    tab: Value,
    onBoundarySwipe: (direction: SwipeDirection) => boolean
  ) => ReactNode
  size?: 'default' | 'small'
  enterAnimation?: GameScreenContentPanelProps['enterAnimation']
  role?: GameScreenContentPanelProps['role']
}
