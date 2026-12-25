import { PlayerProfileFriends } from '../PlayerProfileFriends'
import { PlayerProfileMeTab } from '../PlayerProfileMeTab'
import type { PlayerProfileScreenTabContentProps } from './PlayerProfileScreenTabContent.type'

export function PlayerProfileScreenTabContent({
  tab,
  friendsListResetKey,
  name,
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  dailyStreaks,
  onRenamePlayerName,
  notifyGameEvent,
  selectedFriend,
  onSelectFriend,
  friendSortDirection,
  onSortControlVisibilityChange,
  isFriendsTabActive,
  onBoundarySwipe
}: PlayerProfileScreenTabContentProps) {
  if (tab === 'me') {
    return (
      <PlayerProfileMeTab
        name={name}
        experience={experience}
        digitalEnergy={digitalEnergy}
        codeFragments={codeFragments}
        discoveredPatternsCount={discoveredPatternsCount}
        statistics={statistics}
        dailyStreaks={dailyStreaks}
        onRenamePlayerName={onRenamePlayerName}
      />
    )
  }

  return (
    <PlayerProfileFriends
      notifyGameEvent={notifyGameEvent}
      friendsListResetKey={friendsListResetKey}
      onBoundarySwipe={onBoundarySwipe}
      selectedFriend={selectedFriend}
      onSelectFriend={onSelectFriend}
      friendSortDirection={friendSortDirection}
      isFriendsTabActive={isFriendsTabActive}
      onSortControlVisibilityChange={onSortControlVisibilityChange}
    />
  )
}
