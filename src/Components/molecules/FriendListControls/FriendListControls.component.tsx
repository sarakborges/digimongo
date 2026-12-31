import { getTexts } from '@/Helpers/Language'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch'

import type { FriendListControlsProps } from '@/Components/molecules/FriendListControls/FriendListControls.type'

export function FriendListControls({
  searchTerm,
  onSearchChange
}: FriendListControlsProps) {
  return (
    <HeaderSearch
      label={getTexts('GAME_FRIENDS_LIST_SEARCH_LABEL')}
      placeholder={getTexts('GAME_FRIENDS_LIST_SEARCH_PLACEHOLDER')}
      value={searchTerm}
      clearLabel={getTexts('GAME_FRIENDS_LIST_CLEAR_SEARCH_LABEL')}
      onChange={onSearchChange}
    />
  )
}
