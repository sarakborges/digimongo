import { GameSearchInput } from '../GameSearchInput'
import type { PlayerFriendsListControlsProps } from './PlayerFriendsListControls.type'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerFriendsListControls.style.css'

export function PlayerFriendsListControls({
  searchTerm,
  onSearchChange
}: PlayerFriendsListControlsProps) {
  return (
    <div className="player-friends-list-controls">
      <GameSearchInput
        id="player-friends-list-search"
        label={getTexts('GAME_FRIENDS_LIST_SEARCH_LABEL')}
        placeholder={getTexts('GAME_FRIENDS_LIST_SEARCH_PLACEHOLDER')}
        value={searchTerm}
        clearButtonLabel={getTexts('GAME_FRIENDS_LIST_CLEAR_SEARCH_LABEL')}
        onChange={onSearchChange}
      />
    </div>
  )
}
