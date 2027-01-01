import { getTexts } from '@/Helpers/Language'
import {
  formatFriendCode,
  useFriendList
} from '@/Helpers/Systems/Friends/Index'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch/Index'

import { EmptyState } from '@/Components/molecules/EmptyState/Index'
import { FriendGiftStatus } from '@/Components/molecules/FriendGiftStatus/Index'
import { PlayerAvatarIcon } from '@/Components/atoms/PlayerAvatarIcon/Index'
import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'
import { DataView } from '@/Components/organisms/DataView/Index'

export function FriendList() {
  const {
    hasFriends,
    searchTerm,
    setSearchTerm,
    visibleFriends,
    groups,
    selectFriend
  } = useFriendList()

  if (!hasFriends) {
    return (
      <EmptyState
        title={getTexts('GAME_FRIENDS_LIST_EMPTY_TITLE')}
        description={getTexts('GAME_FRIENDS_LIST_EMPTY_DESCRIPTION')}
      />
    )
  }

  return (
    <>
      <HeaderSearch
        label={getTexts('GAME_FRIENDS_LIST_SEARCH_LABEL')}
        placeholder={getTexts('GAME_FRIENDS_LIST_SEARCH_PLACEHOLDER')}
        value={searchTerm}
        clearLabel={getTexts('GAME_FRIENDS_LIST_CLEAR_SEARCH_LABEL')}
        onChange={setSearchTerm}
      />
      {visibleFriends.length > 0 ? (
        <ScrollArea>
          <DataView
            groups={groups}
            displayFormat="list"
            getPresentation={(friend) => ({
              visual: <PlayerAvatarIcon />,
              title: friend.name,
              description: (
                <>
                  <span>{formatFriendCode(friend.friendCode)}</span>
                  <FriendGiftStatus
                    receivedAt={friend.pendingGiftReceivedAt}
                    sentAt={friend.pendingGiftSentAt}
                  />
                </>
              ),
              trailing: null
            })}
            onSelect={(friend) => selectFriend(friend.id)}
          />
        </ScrollArea>
      ) : (
        <EmptyState
          title={getTexts('GAME_FRIENDS_LIST_NO_RESULTS_TITLE')}
          description={getTexts('GAME_FRIENDS_LIST_NO_RESULTS_DESCRIPTION')}
        />
      )}
    </>
  )
}
