import { Button } from '../../../../DesignSystem/Button'
import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import {
  getDigimonCp,
  getDigimonDisplayName
} from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'
import { DigimonArtwork } from '../DigimonArtwork'

type DigimonCollectionGridProps = {
  digimons: CapturedDigimon[]
  collectionCount: number
  speciesById: Record<string, DigimonSpecies>
  onSelect: (digimon: CapturedDigimon) => void
}

export function DigimonCollectionGrid({
  digimons,
  collectionCount,
  speciesById,
  onSelect
}: DigimonCollectionGridProps) {
  if (digimons.length === 0) {
    return (
      <div
        className={[
          'digimon-collection-screen-empty',
          collectionCount > 0
            ? 'digimon-collection-screen-empty-no-results'
            : ''
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {collectionCount === 0 ? (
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
  }

  return (
    <div className="digimon-collection-screen-grid">
      {digimons.map((digimon) => {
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
              <DigimonArtwork
                src={species?.image}
                alt=""
                loading="lazy"
                draggable={false}
              />
            </span>
            <span className="digimon-collection-entry-name">
              {displayName}
            </span>
          </Button>
        )
      })}
    </div>
  )
}

import './DigimonCollectionGrid.style.css'
