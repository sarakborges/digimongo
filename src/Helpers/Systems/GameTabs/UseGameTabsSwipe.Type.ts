import type { SwipeDirection } from '../../../Types'

export type UseGameTabsSwipeProps<T extends string> = {
  activeTab: T
  tabValues: readonly T[]
  onNavigate: (tab: T) => void
  onBoundarySwipe?: (direction: SwipeDirection) => boolean
}
