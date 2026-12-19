import { Button } from '../../../../DesignSystem/Button'
import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { DigimonCollectionList } from '../DigimonCollectionList'

import {
  getDigimonCp,
  getDigimonDisplayName
} from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'

import './DigimonCollectionGrid.style.css'

type DigimonCollectionGridProps = {
  digimons: CapturedDigimon[]
  collectionCount: number
  speciesById: Record<string, DigimonSpecies>
  onSelect: (digimon: CapturedDigimon) => void
  displayFormat: 'table' | 'list'
}

export function DigimonCollectionGrid({
  digimons,
  collectionCount,
  speciesById,
  onSelect,
  displayFormat
}: DigimonCollectionGridProps) {
  if (digimons.length === 0) {
    const hasNoResults = collectionCount > 0
    return (
      <DigimonCollectionEmptyState
        title={getTexts(
          hasNoResults
            ? 'GAME_COLLECTION_NO_RESULTS_TITLE'
            : 'GAME_COLLECTION_NO_DIGIMONS_TITLE'
        )}
        description={getTexts(
          hasNoResults
            ? 'GAME_COLLECTION_NO_RESULTS_DESCRIPTION'
            : 'GAME_COLLECTION_NO_DIGIMONS_DESCRIPTION'
        )}
        noResults={hasNoResults}
      />
    )
  }

  if (displayFormat === 'list') {
    return (
      <DigimonCollectionList
        digimons={digimons}
        speciesById={speciesById}
        onSelect={onSelect}
      />
    )
  }

  return (
    <GameDataTable
      items={digimons}
      getKey={(digimon) => digimon.id}
      renderItem={(digimon) => {
        const species = speciesById[digimon.speciesId]
        const cp = getDigimonCp(species, digimon)
        const displayName = getDigimonDisplayName(digimon, species)

        return (
          <Button
            type="button"
            variant="ghost"
            className="game-data-table-entry digimon-collection-entry"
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
            <span className="game-data-table-entry-meta digimon-collection-entry-cp">
              {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
            </span>
            <span className="game-data-table-entry-visual digimon-collection-entry-visual">
              <DigimonArtwork
                src={species?.image}
                alt=""
                loading="lazy"
                draggable={false}
              />
            </span>
            <strong className="game-data-table-entry-title">
              {displayName}
            </strong>
          </Button>
        )
      }}
    />
  )
}
