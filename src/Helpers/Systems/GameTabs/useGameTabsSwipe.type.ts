import type {
  SwipeDirection,
  SwipeInteractionState
} from '../../../Types'

export type GameTabsSwipeState<T extends string> = {
  offsetX: number
  targetTab: T | null
  status: SwipeInteractionState
}

export type UseGameTabsSwipeProps<T extends string> = {
  activeTab: T
  tabValues: readonly T[]
  onNavigate: (tab: T) => void
  onBoundarySwipe?: (direction: SwipeDirection) => boolean
}
