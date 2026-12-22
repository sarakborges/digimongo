import { Button } from '../../../../DesignSystem/Button'
import { FaArrowDownAZ } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerFriendsSortButton.style.css'

type PlayerFriendsSortButtonProps = {
  sortDirection: 'ascending' | 'descending'
  onToggle: () => void
}

export function PlayerFriendsSortButton({
  sortDirection,
  onToggle
}: PlayerFriendsSortButtonProps) {
  const directionKey =
    sortDirection === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  const sortLabel = getTexts('GAME_FRIENDS_SORT_BUTTON_LABEL', {
    '{{DIRECTION}}': getTexts(directionKey)
  })

  return (
    <div className="player-friends-sort-controls">
      <Button
        type="button"
        size="control"
        className="player-friends-list-sort"
        aria-label={sortLabel}
        title={sortLabel}
        onClick={onToggle}
      >
        <FaArrowDownAZ aria-hidden="true" />
        <span aria-hidden="true">
          {sortDirection === 'ascending' ? '↑' : '↓'}
        </span>
      </Button>
    </div>
  )
}
