import { Button } from '../../../../DesignSystem/Button'
import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'

import {
  getDigimonCp,
  getDigimonDisplayName
} from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'

import './DigimonCollectionList.style.css'

type DigimonCollectionListProps = {
  digimons: CapturedDigimon[]
  speciesById: Record<string, DigimonSpecies>
  onSelect: (digimon: CapturedDigimon) => void
}

export function DigimonCollectionList({
  digimons,
  speciesById,
  onSelect
}: DigimonCollectionListProps) {
  return (
    <div className="digimon-collection-screen-list">
      {digimons.map((digimon) => {
        const species = speciesById[digimon.speciesId]
        const cp = getDigimonCp(species, digimon)
        const displayName = getDigimonDisplayName(digimon, species)

        return (
          <Button
            key={digimon.id}
            type="button"
            className="digimon-collection-screen-list-entry"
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
            <span className="digimon-collection-screen-list-artwork">
              <DigimonArtwork
                src={species?.image}
                alt=""
                loading="lazy"
                draggable={false}
              />
            </span>
            <span className="digimon-collection-screen-list-copy">
              <strong>{displayName}</strong>
              <span>{getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}</span>
            </span>
            <span className="digimon-collection-screen-list-arrow" aria-hidden="true">
              ›
            </span>
          </Button>
        )
      })}
    </div>
  )
}
