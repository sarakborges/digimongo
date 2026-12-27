import { Button } from '@/DesignSystem/Button'
import { Input } from '@/DesignSystem/Input'
import type { PlayerFriendsListControlsProps } from '@/Components/Main/Game/PlayerFriendsListControls/PlayerFriendsListControls.type'
import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/PlayerFriendsListControls/PlayerFriendsListControls.style.css'

export function PlayerFriendsListControls({
  searchTerm,
  onSearchChange
}: PlayerFriendsListControlsProps) {
  return (
    <div className="player-friends-list-controls">
      <Input
        id="player-friends-list-search"
        label={getTexts('GAME_FRIENDS_LIST_SEARCH_LABEL')}
        icon={<FaMagnifyingGlass aria-hidden="true" />}
        type="search"
        grow
        value={searchTerm}
        placeholder={getTexts('GAME_FRIENDS_LIST_SEARCH_PLACEHOLDER')}
        onChange={(event) => onSearchChange(event.target.value)}
        trailing={
          searchTerm ? (
            <Button
              type="button"
              size="control"
              variant="ghost"
              aria-label={getTexts('GAME_FRIENDS_LIST_CLEAR_SEARCH_LABEL')}
              title={getTexts('GAME_FRIENDS_LIST_CLEAR_SEARCH_LABEL')}
              onClick={() => onSearchChange('')}
            >
              <FaXmark aria-hidden="true" />
            </Button>
          ) : undefined
        }
      />
    </div>
  )
}
