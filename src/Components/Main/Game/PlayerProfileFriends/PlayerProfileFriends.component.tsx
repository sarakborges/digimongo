import {
  PlayerFriendActionsContext,
  usePlayerFriendActions
} from '@/Helpers/Systems/Friends'

import { PlayerFriendProfileScreen } from '@/Components/Main/Game/PlayerFriendProfileScreen'
import type { PlayerProfileFriendsProps } from '@/Components/Main/Game/PlayerProfileFriends/PlayerProfileFriends.type'
import { PlayerProfileFriendsTabs } from '@/Components/Main/Game/PlayerProfileFriendsTabs'

export function PlayerProfileFriends({
  notifyGameEvent,
  friendsListResetKey,
  onBoundarySwipe,
  selectedFriend,
  onSelectFriend,
  friendSortMethod,
  friendSortDirection,
  isFriendsTabActive,
  onSortControlVisibilityChange
}: PlayerProfileFriendsProps) {
  const actions = usePlayerFriendActions({ notifyGameEvent })
  const friend = selectedFriend
    ? actions.friends.friends?.friends.find(({ id }) => id === selectedFriend.id) ??
      selectedFriend
    : null

  return (
    <PlayerFriendActionsContext.Provider value={{ actions, notifyGameEvent }}>
      {friend ? (
        <PlayerFriendProfileScreen
          friend={friend}
          onBack={() => onSelectFriend(null)}
        />
      ) : (
        <PlayerProfileFriendsTabs
          key={friendsListResetKey}
          onSelectFriend={onSelectFriend}
          onBoundarySwipe={onBoundarySwipe}
          friendSortMethod={friendSortMethod}
          friendSortDirection={friendSortDirection}
          isFriendsTabActive={isFriendsTabActive}
          onSortControlVisibilityChange={onSortControlVisibilityChange}
        />
      )}
    </PlayerFriendActionsContext.Provider>
  )
}
