import { GameListItem } from '../../../../DesignSystem/GameListItem'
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
    <div className="digimon-collection-screen-list" role="list">
      {digimons.map((digimon) => {
        const species = speciesById[digimon.speciesId]
        const cp = getDigimonCp(species, digimon)
        const displayName = getDigimonDisplayName(digimon, species)

        return (
          <GameListItem
            key={digimon.id}
            ariaLabel={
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
            <span className="game-list-item-leading">
              <DigimonArtwork
                src={species?.image}
                alt=""
                loading="lazy"
                draggable={false}
              />
            </span>
            <span className="game-list-item-copy">
              <strong className="game-list-item-title">{displayName}</strong>
              <span className="game-list-item-description">
                {getTexts('DIGIMON_CP_LABEL')} {cp ?? '—'}
              </span>
            </span>
            <span
              className="game-list-item-trailing digimon-collection-screen-list-arrow"
              aria-hidden="true"
            >
              ›
            </span>
          </GameListItem>
        )
      })}
    </div>
  )
}
