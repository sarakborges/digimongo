import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import { FaArrowDownAZ, FaMagnifyingGlass, FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerFriendsListControls.style.css'

type PlayerFriendsListControlsProps = {
  searchTerm: string
  sortDirection: 'ascending' | 'descending'
  onSearchChange: (value: string) => void
  onSortDirectionChange: () => void
}

export function PlayerFriendsListControls({
  searchTerm,
  sortDirection,
  onSearchChange,
  onSortDirectionChange
}: PlayerFriendsListControlsProps) {
  const directionKey =
    sortDirection === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  const sortLabel = getTexts('GAME_FRIENDS_SORT_BUTTON_LABEL', {
    '{{DIRECTION}}': getTexts(directionKey)
  })

  return (
    <div className="player-friends-list-controls">
      <Input
        id="player-friends-list-search"
        label={getTexts('GAME_FRIENDS_LIST_SEARCH_LABEL')}
        icon={<FaMagnifyingGlass aria-hidden="true" />}
        type="search"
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
      <Button
        type="button"
        size="control"
        className="player-friends-list-sort"
        aria-label={sortLabel}
        title={sortLabel}
        onClick={onSortDirectionChange}
      >
        <FaArrowDownAZ aria-hidden="true" />
        <span aria-hidden="true">
          {sortDirection === 'ascending' ? '↑' : '↓'}
        </span>
      </Button>
    </div>
  )
}
