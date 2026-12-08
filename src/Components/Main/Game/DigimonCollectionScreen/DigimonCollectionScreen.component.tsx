import { type AnimationEvent as ReactAnimationEvent, type FC, useEffect, useMemo, useRef, useState } from 'react'

import {
  FaArrowDownAZ,
  FaBolt,
  FaClock,
  FaMagnifyingGlass,
  FaXmark
} from 'react-icons/fa6'

import type {
  CapturedDigimon,
  DigimonCollectionSort,
  DigimonCollectionSortDirection,
  DigimonCollectionSortMethod,
  DigimonSpecies,
  PlayerDigitama
} from '../../../../Types'

import {
  getDigimonCp,
  getDigimonDisplayName
} from '../../../../Helpers/Digimon'
import { getTextLocale, getTexts } from '../../../../Helpers/Language'

import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import { DigimonArtwork } from '../DigimonArtwork'

import './DigimonCollectionScreen.style.css'
import './DigimonCollectionScreenControls.style.css'
import './DigimonCollectionScreenEmptyAndDigitamas.style.css'
import './DigimonCollectionScreenGrid.style.css'
import './DigimonCollectionScreenMotion.style.css'
import './DigimonCollectionScreenSearch.style.css'
import './DigimonCollectionScreenSearchClear.style.css'
import './DigimonCollectionScreenSortControls.style.css'
import './DigimonCollectionScreenSortMenu.style.css'
import './DigimonCollectionScreenEntry.style.css'

type DigimonCollectionScreenProps = {
  collection: CapturedDigimon[]
  digitamas: PlayerDigitama[]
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
  digitamas,
  speciesById,
  hidden = false,
  sortPreferences,
  onBack,
  onSelect,
  onVisibleDigimonIdsChange,
  onSortPreferencesChange
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState<'digimons' | 'digitamas'>('digimons')
  const [sortMethod, setSortMethod] = useState<DigimonCollectionSortMethod>(
    sortPreferences?.method ?? 'recent'
  )
  const [sortDirection, setSortDirection] =
    useState<DigimonCollectionSortDirection>(
      sortPreferences?.method === 'name' ? 'ascending' : 'descending'
    )
  const [sortMenuOpen, setSortMenuOpen] = useState(false)
  const [sortMenuClosing, setSortMenuClosing] = useState(false)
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
        setSortMenuClosing(true)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSortMenuClosing(true)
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
    if (method === sortMethod) {
      setSortDirection((current) =>
        current === 'ascending' ? 'descending' : 'ascending'
      )
      return
    }

    setSortMethod(method)
    setSortDirection(method === 'name' ? 'ascending' : 'descending')
    onSortPreferencesChange({ method })
  }

  return (
    <section
      className={[
        'digimon-collection-screen',
        'game-screen-surface',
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
          <div className="digimon-collection-screen-tabs" role="tablist">
            <Button
              type="button"
              role="tab"
              aria-selected={activeTab === 'digimons'}
              className={
                activeTab === 'digimons'
                  ? 'digimon-collection-screen-tab digimon-collection-screen-tab-active'
                  : 'digimon-collection-screen-tab'
              }
              onClick={() => setActiveTab('digimons')}
            >
              <span className="digimon-collection-screen-tab-title">
                {getTexts('GAME_COLLECTION_TITLE')}
              </span>
              <span className="digimon-collection-screen-tab-subtitle">
                {getTexts('GAME_COLLECTION_CAPTURED_COUNT', {
                  '{{COUNT}}': collection.length.toLocaleString(getTextLocale())
                })}
              </span>
            </Button>
            <span
              className="digimon-collection-screen-tab-separator"
              aria-hidden="true"
            />
            <Button
              type="button"
              role="tab"
              aria-selected={activeTab === 'digitamas'}
              className={
                activeTab === 'digitamas'
                  ? 'digimon-collection-screen-tab digimon-collection-screen-tab-active'
                  : 'digimon-collection-screen-tab'
              }
              onClick={() => setActiveTab('digitamas')}
            >
              <span className="digimon-collection-screen-tab-title">
                {getTexts('GAME_COLLECTION_DIGITAMAS_TITLE')}
              </span>
              <span className="digimon-collection-screen-tab-subtitle">
                {getTexts('GAME_COLLECTION_DIGITAMA_FOUND_COUNT', {
                  '{{COUNT}}': digitamas.length.toLocaleString(getTextLocale())
                })}
              </span>
            </Button>
          </div>
        </div>
      </header>

      {activeTab === 'digimons' && (
        <div className="digimon-collection-screen-search">
          <FaMagnifyingGlass aria-hidden="true" />
          <Input
            id="digimon-collection-search"
            label={getTexts('GAME_COLLECTION_SEARCH_LABEL')}
            hideLabel
            type="search"
            className="digimon-collection-screen-search-input"
            value={searchTerm}
            placeholder={getTexts('GAME_COLLECTION_SEARCH_PLACEHOLDER')}
            autoComplete="off"
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          {searchTerm && (
            <Button
              type="button"
              className="digimon-collection-screen-search-clear"
              aria-label={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
              title={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
              onClick={() => setSearchTerm('')}
            >
              <FaXmark aria-hidden="true" />
            </Button>
          )}
        </div>
      )}

      <div
        key={activeTab}
        className="digimon-collection-screen-results game-screen-tab-panel"
      >
        {activeTab === 'digimons' ? (
          visibleDigimons.length > 0 ? (
            <div className="digimon-collection-screen-grid">
              {visibleDigimons.map((digimon) => {
                const species = speciesById[digimon.speciesId]
                const cp = getDigimonCp(species, digimon)
                const displayName = getDigimonDisplayName(digimon, species)

                return (
                  <Button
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
                      <DigimonArtwork src={species?.image} alt="" loading="lazy" draggable={false} />
                    </span>

                    <span className="digimon-collection-entry-name">
                      {displayName}
                    </span>
                  </Button>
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
          )
        ) : digitamas.length > 0 ? (
          <div className="digimon-collection-screen-digitama-list">
            {digitamas.map((digitama) => (
              <article
                className="digimon-collection-screen-digitama-entry"
                key={digitama.id}
              >
                <span className="digimon-collection-screen-digitama-copy">
                  <strong>{getTexts('GAME_COLLECTION_DIGITAMA_ENTRY_TITLE')}</strong>
                  <span>
                    {new Date(digitama.foundAt).toLocaleDateString(
                      getTextLocale()
                    )}
                  </span>
                </span>
              </article>
            ))}
          </div>
        ) : (
          <div className="digimon-collection-screen-empty">
            <h2>{getTexts('GAME_COLLECTION_NO_DIGITAMAS_TITLE')}</h2>
            <p>{getTexts('GAME_COLLECTION_NO_DIGITAMAS_DESCRIPTION')}</p>
          </div>
        )}
      </div>

      {activeTab === 'digimons' && (
        <div className="digimon-collection-screen-sort" ref={sortMenuRef}>
          {sortMenuOpen ? (
            <div
              className={[
                'digimon-collection-screen-sort-menu game-screen-surface',
                sortMenuClosing
                  ? 'digimon-collection-screen-sort-menu-closing'
                  : ''
              ]
                .filter(Boolean)
                .join(' ')}
              onAnimationEnd={(event: ReactAnimationEvent<HTMLDivElement>) => {
                if (event.target !== event.currentTarget || !sortMenuClosing) {
                  return
                }

                setSortMenuOpen(false)
                setSortMenuClosing(false)
              }}
            >
              <div
                className="digimon-collection-screen-sort-menu-list"
                id="digimon-collection-sort-menu"
                role="menu"
                aria-label={getTexts('GAME_COLLECTION_SORT_MENU_LABEL')}
              >
                <Button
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
                </Button>

                <Button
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
                </Button>

                <Button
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
                </Button>
              </div>

              <Button
                type="button"
                className="game-control-button game-back-button digimon-collection-screen-sort-close"
                aria-label={getTexts('UI_BACK_TO_MENU')}
                title={getTexts('UI_BACK_TO_MENU')}
                onClick={() => setSortMenuClosing(true)}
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
              onClick={() => {
                setSortMenuClosing(false)
                setSortMenuOpen(true)
              }}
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
      )}
    </section>
  )
}
