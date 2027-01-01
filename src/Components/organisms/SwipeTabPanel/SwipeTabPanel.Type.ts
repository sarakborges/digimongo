import type { ReactNode } from 'react'

import type { SwipeDirection } from '@/Types'

import type { TabOption } from '@/Components/molecules/TabBar/Index'

export type SwipeTabPanelProps<Value extends string> = {
  activeTab: Value
  tabs: TabOption<Value>[]
  onChange: (tab: Value) => void
  onBoundarySwipe?: (direction: SwipeDirection) => boolean
  renderPage: (
    tab: Value,
    onBoundarySwipe: (direction: SwipeDirection) => boolean
  ) => ReactNode
}
