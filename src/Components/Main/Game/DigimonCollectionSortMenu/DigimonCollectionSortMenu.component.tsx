import type { AnimationEvent } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type {
  DigimonCollectionSortDirection,
  DigimonCollectionSortMethod
} from '../../../../Types'
import { FaArrowDownAZ, FaBolt, FaClock, FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonCollectionSortMenu.style.css'

type DigimonCollectionSortMenuProps = {
  sortMethod: DigimonCollectionSortMethod
  sortDirection: DigimonCollectionSortDirection
  sortDirectionLabel: string
  closing: boolean
  onSelect: (method: DigimonCollectionSortMethod) => void
  onClose: () => void
  onAnimationEnd: (event: AnimationEvent<HTMLDivElement>) => void
}

export function DigimonCollectionSortMenu({
  sortMethod,
  sortDirection,
  sortDirectionLabel,
  closing,
  onSelect,
  onClose,
  onAnimationEnd
}: DigimonCollectionSortMenuProps) {
  const options = [
    {
      method: 'recent' as const,
      label: getTexts('GAME_COLLECTION_SORT_RECENT'),
      icon: <FaClock aria-hidden="true" />
    },
    {
      method: 'name' as const,
      label: getTexts('GAME_COLLECTION_SORT_NAME'),
      icon: <FaArrowDownAZ aria-hidden="true" />
    },
    {
      method: 'cp' as const,
      label: getTexts('GAME_COLLECTION_SORT_CP'),
      icon: <FaBolt aria-hidden="true" />
    }
  ]

  return (
    <div
      className={[
        'digimon-collection-screen-sort-menu game-screen-surface',
        closing ? 'digimon-collection-screen-sort-menu-closing' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      onAnimationEnd={onAnimationEnd}
    >
      <div
        className="digimon-collection-screen-sort-menu-list"
        id="digimon-collection-sort-menu"
        role="menu"
        aria-label={getTexts('GAME_COLLECTION_SORT_MENU_LABEL')}
      >
        {options.map((option) => {
          const isActive = option.method === sortMethod

          return (
            <Button
              key={option.method}
              type="button"
              role="menuitemradio"
              aria-checked={isActive}
              className="digimon-collection-screen-sort-option"
              onClick={() => onSelect(option.method)}
            >
              <span>{option.label}</span>
              {option.icon}
              <span
                className={[
                  'digimon-collection-screen-sort-selected',
                  isActive
                    ? 'digimon-collection-screen-sort-selected-active'
                    : ''
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-label={isActive ? sortDirectionLabel : undefined}
                aria-hidden={!isActive}
              >
                {sortDirection === 'ascending' ? '↑' : '↓'}
              </span>
            </Button>
          )
        })}
      </div>

      <Button
        type="button"
        className="game-control-button game-back-button digimon-collection-screen-sort-close"
        aria-label={getTexts('UI_BACK_TO_MENU')}
        title={getTexts('UI_BACK_TO_MENU')}
        onClick={onClose}
      >
        <FaXmark aria-hidden="true" />
      </Button>
    </div>
  )
}
