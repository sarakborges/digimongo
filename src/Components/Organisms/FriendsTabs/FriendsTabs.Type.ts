import type { SwipeDirection } from '@/Types/Index'

export type FriendsTab = 'list' | 'requests' | 'add'

export type FriendsTabsProps = {
  onBoundarySwipe: (direction: SwipeDirection) => boolean
}
