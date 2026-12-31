import type {
  PlayerFriend,
  PlayerFriendSortMethod
} from '@/Types'

export type ProfileTabsProps = {
  selectedFriend: PlayerFriend | null
  onSelectFriend: (friend: PlayerFriend | null) => void
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
  onSortControlVisibilityChange: (visible: boolean) => void
}
