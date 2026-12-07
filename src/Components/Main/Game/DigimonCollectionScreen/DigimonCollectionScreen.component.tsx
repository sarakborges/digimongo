import { type FC, useEffect, useMemo, useRef, useState } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type {
  CapturedDigimon,
  DigimonCollectionSort,
  DigimonCollectionSortDirection,
  DigimonCollectionSortMethod,
  DigimonSpecies
} from '../../../../Types'
import {
  FaArrowDownAZ,
  FaXmark,
  FaBolt,
  FaClock,
  FaMagnifyingGlass
} from 'react-icons/fa6'

import {
  getDigimonCp,
  getDigimonDisplayName
} from '../../../../Helpers/Digimon'
import { getTextLocale, getTexts } from '../../../../Helpers/Language'
import { DigimonArtwork } from '../DigimonArtwork'

import './DigimonCollectionScreen.style.css'

type DigimonCollectionScreenProps = {
  collection: CapturedDigimon[]
  speciesById: Record<string, DigimonSpecies>
  hidden?: boolean
  sortPreferences?: DigimonCollectionSort
  onBack: () => void
  onSelect: (digimon: CapturedDigimon) => void
  onVisibleDigimonIdsChange: (ids: string[]) => void
  onSortPreferencesChange: (preferences: DigimonCollectionSort) => void
}

const getSortLabel = (method: DigimonCollectionSortMethod) => {
  switch (method) {
    case 'recent':
      return getTexts('GAME_COLLECTION_SORT_RECENT')
    case 'name':
      return getTexts('GAME_COLLECTION_SORT_NAME')
    case 'cp':
      return getTexts('GAME_COLLECTION_SORT_CP')
  }
}

export const DigimonCollectionScreen: FC<DigimonCollectionScreenProps> = ({
  collection,
  speciesById,
  hidden = false,
  sortPreferences,
  onBack,
  onSelect,
  onVisibleDigimonIdsChange,
  onSortPreferencesChange
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortMethod, setSortMethod] = useState<DigimonCollectionSortMethod>(
    sortPreferences?.method ?? 'recent'
  )
  const [sortDirection, setSortDirection] =
    useState<DigimonCollectionSortDirection>(
      sortPreferences?.method === 'name' ? 'ascending' : 'descending'
    )
  const [sortMenuOpen, setSortMenuOpen] = useState(false)
  const sortMenuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!sortMenuOpen) {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) {
        return
      }

      if (!sortMenuRef.current?.contains(event.target)) {
        setSortMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSortMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [sortMenuOpen])

  const visibleDigimons = useMemo(() => {
    const normalizedSearch = searchTerm
      .trim()
      .toLocaleLowerCase(getTextLocale())

    return collection
      .filter((digimon) => {
        if (!normalizedSearch) {
          return true
        }

        const species = speciesById[digimon.speciesId]
        const displayName = getDigimonDisplayName(digimon, species)
        const speciesName = species?.name ?? digimon.name

        return (
          displayName
            .toLocaleLowerCase(getTextLocale())
            .includes(normalizedSearch) ||
          speciesName
            .toLocaleLowerCase(getTextLocale())
            .includes(normalizedSearch)
        )
      })
      .sort((left, right) => {
        let comparison = 0

        switch (sortMethod) {
          case 'recent':
            comparison = left.capturedAt - right.capturedAt
            break
          case 'name':
            comparison = getDigimonDisplayName(
              left,
              speciesById[left.speciesId]
            ).localeCompare(
              getDigimonDisplayName(right, speciesById[right.speciesId]),
              getTextLocale(),
              { numeric: true, sensitivity: 'base' }
            )
            break
          case 'cp': {
            const leftCp = getDigimonCp(speciesById[left.speciesId], left)
            const rightCp = getDigimonCp(speciesById[right.speciesId], right)

            if ((leftCp === null) !== (rightCp === null)) {
              return leftCp === null ? 1 : -1
            }

            comparison = (leftCp ?? 0) - (rightCp ?? 0)
            break
          }
        }

        if (comparison === 0 && sortMethod !== 'recent') {
          return right.capturedAt - left.capturedAt
        }

        return sortDirection === 'ascending' ? comparison : -comparison
      })
  }, [collection, searchTerm, sortDirection, sortMethod, speciesById])

  useEffect(() => {
    onVisibleDigimonIdsChange(visibleDigimons.map((digimon) => digimon.id))
  }, [onVisibleDigimonIdsChange, visibleDigimons])

  const sortLabel = getSortLabel(sortMethod)
  const sortDirectionLabel =
    sortDirection === 'ascending'
      ? getTexts('GAME_COLLECTION_SORT_ASCENDING')
      : getTexts('GAME_COLLECTION_SORT_DESCENDING')
  const handleSortMethodChange = (method: DigimonCollectionSortMethod) => {
    let direction: DigimonCollectionSortDirection

    if (method === sortMethod) {
      direction = sortDirection === 'ascending' ? 'descending' : 'ascending'
    } else {
      direction = method === 'name' ? 'ascending' : 'descending'
    }

    setSortMethod(method)
    setSortDirection(direction)

    if (method !== sortMethod) {
      onSortPreferencesChange({ method })
    }
  }

  return (
    <section
      className={[
        'digimon-collection-screen',
        hidden ? 'digimon-collection-screen-hidden' : ''
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={getTexts('GAME_COLLECTION_SCREEN_LABEL')}
      aria-hidden={hidden}
    >
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('UI_BACK_TO_MENU')}
        title={getTexts('UI_BACK_TO_MENU')}
        onClick={onBack}
      >
        <FaXmark aria-hidden="true" />
      </Button>

      <header className="digimon-collection-screen-header">
        <div className="digimon-collection-screen-heading">
          <h1>{getTexts('GAME_COLLECTION_TITLE')}</h1>
          <span>
            {getTexts('GAME_COLLECTION_CAPTURED_COUNT', {
              '{{COUNT}}': collection.length.toLocaleString(getTextLocale())
            })}
          </span>
        </div>
      </header>

      <div className="digimon-collection-screen-search">
        <FaMagnifyingGlass aria-hidden="true" />
        <input
          type="search"
          value={searchTerm}
          placeholder={getTexts('GAME_COLLECTION_SEARCH_PLACEHOLDER')}
          aria-label={getTexts('GAME_COLLECTION_SEARCH_LABEL')}
          autoComplete="off"
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        {searchTerm && (
          <button
            type="button"
            className="digimon-collection-screen-search-clear"
            aria-label={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
            title={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
            onClick={() => setSearchTerm('')}
          >
            <FaXmark aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="digimon-collection-screen-results">
        {visibleDigimons.length > 0 ? (
          <div className="digimon-collection-screen-grid">
            {visibleDigimons.map((digimon) => {
              const species = speciesById[digimon.speciesId]
              const cp = getDigimonCp(species, digimon)
              const displayName = getDigimonDisplayName(digimon, species)

              return (
                <button
                  key={digimon.id}
                  type="button"
                  className="digimon-collection-entry"
                  aria-label={
                    cp === null
                      ? getTexts('GAME_COLLECTION_ENTRY_CP_UNAVAILABLE_LABEL', {
                          '{{NAME}}': displayName
                        })
                      : getTexts('GAME_COLLECTION_ENTRY_CP_LABEL', {
                          '{{NAME}}': displayName,
                          '{{CP}}': String(cp)
                        })
                  }
                  onClick={() => onSelect(digimon)}
                >
                  <span className="game-cp digimon-collection-entry-cp">
                    {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
                  </span>

                  <span className="digimon-collection-entry-visual">
                    {species ? (
                      <DigimonArtwork
                        src={species.image}
                        alt=""
                        loading="lazy"
                        draggable={false}
                      />
                    ) : (
                      <DigimonArtwork alt="" />
                    )}
                  </span>

                  <span className="digimon-collection-entry-name">
                    {displayName}
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          <div
            className={[
              'digimon-collection-screen-empty',
              collection.length > 0
                ? 'digimon-collection-screen-empty-no-results'
                : ''
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {collection.length === 0 ? (
              <>
                <h2>{getTexts('GAME_COLLECTION_NO_DIGIMONS_TITLE')}</h2>
                <p>{getTexts('GAME_COLLECTION_NO_DIGIMONS_DESCRIPTION')}</p>
              </>
            ) : (
              <>
                <h2>{getTexts('GAME_COLLECTION_NO_RESULTS_TITLE')}</h2>
                <p>{getTexts('GAME_COLLECTION_NO_RESULTS_DESCRIPTION')}</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="digimon-collection-screen-sort" ref={sortMenuRef}>
        {sortMenuOpen ? (
          <div className="digimon-collection-screen-sort-menu">
            <div
              className="digimon-collection-screen-sort-menu-list"
              id="digimon-collection-sort-menu"
              role="menu"
              aria-label={getTexts('GAME_COLLECTION_SORT_MENU_LABEL')}
            >
              <button
                type="button"
                role="menuitemradio"
                aria-checked={sortMethod === 'recent'}
                className="digimon-collection-screen-sort-option"
                onClick={() => handleSortMethodChange('recent')}
              >
                <span>{getTexts('GAME_COLLECTION_SORT_RECENT')}</span>
                <FaClock aria-hidden="true" />
                <span
                  className={`digimon-collection-screen-sort-selected ${sortMethod === 'recent' ? 'digimon-collection-screen-sort-selected-active' : ''}`}
                  aria-label={sortMethod === 'recent' ? sortDirectionLabel : undefined}
                  aria-hidden={sortMethod !== 'recent'}
                >
                  {sortDirection === 'ascending' ? '↑' : '↓'}
                </span>
              </button>

              <button
                type="button"
                role="menuitemradio"
                aria-checked={sortMethod === 'name'}
                className="digimon-collection-screen-sort-option"
                onClick={() => handleSortMethodChange('name')}
              >
                <span>{getTexts('GAME_COLLECTION_SORT_NAME')}</span>
                <FaArrowDownAZ aria-hidden="true" />
                <span
                  className={`digimon-collection-screen-sort-selected ${sortMethod === 'name' ? 'digimon-collection-screen-sort-selected-active' : ''}`}
                  aria-label={sortMethod === 'name' ? sortDirectionLabel : undefined}
                  aria-hidden={sortMethod !== 'name'}
                >
                  {sortDirection === 'ascending' ? '↑' : '↓'}
                </span>
              </button>

              <button
                type="button"
                role="menuitemradio"
                aria-checked={sortMethod === 'cp'}
                className="digimon-collection-screen-sort-option"
                onClick={() => handleSortMethodChange('cp')}
              >
                <span>{getTexts('GAME_COLLECTION_SORT_CP')}</span>
                <FaBolt aria-hidden="true" />
                <span
                  className={`digimon-collection-screen-sort-selected ${sortMethod === 'cp' ? 'digimon-collection-screen-sort-selected-active' : ''}`}
                  aria-label={sortMethod === 'cp' ? sortDirectionLabel : undefined}
                  aria-hidden={sortMethod !== 'cp'}
                >
                  {sortDirection === 'ascending' ? '↑' : '↓'}
                </span>
              </button>
            </div>

            <Button
              type="button"
              className="game-control-button game-back-button digimon-collection-screen-sort-close"
              aria-label={getTexts('UI_BACK_TO_MENU')}
              title={getTexts('UI_BACK_TO_MENU')}
              onClick={() => setSortMenuOpen(false)}
            >
              <FaXmark aria-hidden="true" />
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            className="game-control-button digimon-collection-screen-sort-trigger"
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
            onClick={() => setSortMenuOpen(true)}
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
        )}
      </div>
    </section>
  )
}
