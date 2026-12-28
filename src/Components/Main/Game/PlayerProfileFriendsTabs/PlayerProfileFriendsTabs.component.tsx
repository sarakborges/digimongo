import { useEffect, useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud'

import { GameSwipeTabPanel } from '@/Components/Main/Game/GameSwipeTabPanel'
import type { GameTabOption } from '@/Components/Main/Game/GameTabs'
import { PlayerFriendAdd } from '@/Components/Main/Game/PlayerFriendAdd'
import { PlayerFriendRequests } from '@/Components/Main/Game/PlayerFriendRequests'
import { PlayerFriendsList } from '@/Components/Main/Game/PlayerFriendsList'
import type {
  PlayerFriendsTab,
  PlayerProfileFriendsTabsProps
} from '@/Components/Main/Game/PlayerProfileFriendsTabs/PlayerProfileFriendsTabs.type'

export function PlayerProfileFriendsTabs(props: PlayerProfileFriendsTabsProps) {
  const [activeTab, setActiveTab] = useState<PlayerFriendsTab>('list')
  const { data: friendsState } = usePlayerCloudState((state) => state.friends)
  const friends = friendsState?.friends ?? []
  const tabs: GameTabOption<PlayerFriendsTab>[] = [
    { value: 'list', label: getTexts('GAME_FRIENDS_TAB_LIST') },
    { value: 'requests', label: getTexts('GAME_FRIENDS_TAB_REQUESTS') },
    { value: 'add', label: getTexts('GAME_FRIENDS_TAB_ADD') }
  ]
  const shouldShowSortControl =
    props.isFriendsTabActive && activeTab === 'list' && friends.length > 0

  useEffect(() => {
    props.onSortControlVisibilityChange(shouldShowSortControl)
  }, [props.onSortControlVisibilityChange, shouldShowSortControl])

  return (
    <GameSwipeTabPanel
      activeTab={activeTab}
      tabs={tabs}
      ariaLabel={getTexts('GAME_FRIENDS_TABS_LABEL')}
      size="small"
      enterAnimation="slide-in-from-left"
      role="tabpanel"
      onChange={setActiveTab}
      onBoundarySwipe={props.onBoundarySwipe}
      renderPage={(tab) => {
        if (tab === 'list') {
          return (
            <PlayerFriendsList
              friends={friends}
              sortDirection={props.friendSortDirection}
              sortMethod={props.friendSortMethod}
              onSelect={props.onSelectFriend}
            />
          )
        }

        if (tab === 'requests') {
          return (
            <PlayerFriendRequests
              sent={friendsState?.sentRequests ?? []}
              received={friendsState?.receivedRequests ?? []}
              disabled={props.disabled}
              onAccept={props.onAcceptRequest}
              onReject={props.onRejectRequest}
              onCancel={props.onCancelRequest}
            />
          )
        }

        return (
          <PlayerFriendAdd
            friendCode={friendsState?.friendCode ?? ''}
            disabled={props.disabled}
            onAdd={props.onAddFriend}
            notifyGameEvent={props.notifyGameEvent}
          />
        )
      }}
    />
  )
}
