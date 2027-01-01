import type { SwipeDirection } from '@/Types'

export type FriendsTab = 'list' | 'requests' | 'add'

export type FriendsTabsProps = {
  onBoundarySwipe: (direction: SwipeDirection) => boolean
}
