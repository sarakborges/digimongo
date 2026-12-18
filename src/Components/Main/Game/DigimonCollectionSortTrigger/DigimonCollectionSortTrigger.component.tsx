import { Button } from '../../../../DesignSystem/Button'
import type {
  DigimonCollectionSortDirection,
  DigimonCollectionSortMethod
} from '../../../../Types'
import { FaArrowDownAZ, FaBolt, FaClock } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonCollectionSortTrigger.style.css'

type DigimonCollectionSortTriggerProps = {
  sortMethod: DigimonCollectionSortMethod
  sortDirection: DigimonCollectionSortDirection
  sortLabel: string
  sortDirectionLabel: string
  onClick: () => void
}

export function DigimonCollectionSortTrigger({
  sortMethod,
  sortDirection,
  sortLabel,
  sortDirectionLabel,
  onClick
}: DigimonCollectionSortTriggerProps) {
  return (
    <Button
      type="button"
      size="control"
      className="digimon-collection-screen-sort-trigger"
      aria-label={getTexts('GAME_COLLECTION_SORT_BUTTON_LABEL', {
        '{{METHOD}}': sortLabel,
        '{{DIRECTION}}': sortDirectionLabel
      })}
      aria-haspopup="menu"
      aria-controls="digimon-collection-sort-menu"
      aria-expanded={false}
      title={getTexts('GAME_COLLECTION_SORT_BUTTON_TITLE', {
        '{{METHOD}}': sortLabel
      })}
      onClick={onClick}
    >
      {sortMethod === 'recent' ? (
        <FaClock aria-hidden="true" />
      ) : sortMethod === 'name' ? (
        <FaArrowDownAZ aria-hidden="true" />
      ) : (
        <FaBolt aria-hidden="true" />
      )}
      <span
        className="digimon-collection-screen-sort-trigger-direction"
        aria-hidden="true"
      >
        {sortDirection === 'ascending' ? '↑' : '↓'}
      </span>
    </Button>
  )
}
