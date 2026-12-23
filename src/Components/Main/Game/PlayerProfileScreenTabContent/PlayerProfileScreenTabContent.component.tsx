import type {
  GameNotification,
  PlayerDailyStreaks,
  PlayerFriend,
  PlayerProfileStatistics
} from '../../../../Types'
import { PlayerProfileFriends } from '../PlayerProfileFriends'
import { PlayerProfileMeTab } from '../PlayerProfileMeTab'

type PlayerProfileScreenTabContentProps = {
  tab: 'me' | 'friends'
  friendsListResetKey: number
  name: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  dailyStreaks: PlayerDailyStreaks
  onRenamePlayerName: (name: string) => boolean | Promise<boolean>
  notifyGameEvent: (notification: GameNotification) => void
  selectedFriend: PlayerFriend | null
  onSelectFriend: (friend: PlayerFriend | null) => void
  friendSortDirection: 'ascending' | 'descending'
  onSortControlVisibilityChange: (visible: boolean) => void
  isFriendsTabActive: boolean
  onBoundarySwipe: (direction: -1 | 1) => boolean
}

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
