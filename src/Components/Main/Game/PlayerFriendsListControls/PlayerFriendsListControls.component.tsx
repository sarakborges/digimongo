import { getTexts } from '@/Helpers/Language'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch'

import type { PlayerFriendsListControlsProps } from '@/Components/Main/Game/PlayerFriendsListControls/PlayerFriendsListControls.type'

export function PlayerFriendsListControls({
  searchTerm,
  onSearchChange
}: PlayerFriendsListControlsProps) {
  return (
    <HeaderSearch
      id="player-friends-list-search"
      label={getTexts('GAME_FRIENDS_LIST_SEARCH_LABEL')}
      placeholder={getTexts('GAME_FRIENDS_LIST_SEARCH_PLACEHOLDER')}
      value={searchTerm}
      clearLabel={getTexts('GAME_FRIENDS_LIST_CLEAR_SEARCH_LABEL')}
      onChange={onSearchChange}
    />
  )
}
