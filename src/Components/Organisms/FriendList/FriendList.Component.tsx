import { getTexts } from '@/Helpers/Language/Index'
import {
  formatFriendCode,
  useFriendList
} from '@/Helpers/Systems/Friends/Index'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch/Index'

import { PlayerAvatarIcon } from '@/Components/Atoms/PlayerAvatarIcon/Index'
import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { EmptyState } from '@/Components/Molecules/EmptyState/Index'
import { FriendGiftStatus } from '@/Components/Molecules/FriendGiftStatus/Index'
import { DataView } from '@/Components/Organisms/DataView/Index'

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
