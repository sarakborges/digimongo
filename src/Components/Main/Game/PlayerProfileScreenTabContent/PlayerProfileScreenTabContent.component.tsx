import { PlayerProfileFriends } from '@/Components/Main/Game/PlayerProfileFriends'
import { PlayerProfileMeTab } from '@/Components/Main/Game/PlayerProfileMeTab'
import type { PlayerProfileScreenTabContentProps } from '@/Components/Main/Game/PlayerProfileScreenTabContent/PlayerProfileScreenTabContent.type'

export function PlayerProfileScreenTabContent({
  tab,
  friendsListResetKey,
  notifyGameEvent,
  selectedFriend,
  onSelectFriend,
  friendSortMethod,
  friendSortDirection,
  onSortControlVisibilityChange,
  isFriendsTabActive,
  onBoundarySwipe
}: PlayerProfileScreenTabContentProps) {
  if (tab === 'me') return <PlayerProfileMeTab />

  return (
    <PlayerProfileFriends
      notifyGameEvent={notifyGameEvent}
      friendsListResetKey={friendsListResetKey}
      onBoundarySwipe={onBoundarySwipe}
      selectedFriend={selectedFriend}
      onSelectFriend={onSelectFriend}
      friendSortMethod={friendSortMethod}
      friendSortDirection={friendSortDirection}
      isFriendsTabActive={isFriendsTabActive}
      onSortControlVisibilityChange={onSortControlVisibilityChange}
    />
  )
}
