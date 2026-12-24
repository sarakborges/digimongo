import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import { DigimonCatalogEntry } from '../DigimonCatalogEntry'

import {
  getDigimonCp,
  getDigimonDisplayName
} from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'

import './DigimonCollectionList.style.css'

import type { DigimonCollectionListProps } from './DigimonCollectionList.type'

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
          <DigimonCatalogEntry
            key={digimon.id}
            layout="list"
            artworkSrc={species?.image}
            name={displayName}
            metadata={`${getTexts('DIGIMON_CP_LABEL')} ${cp ?? '—'}`}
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
            onSelect={() => onSelect(digimon)}
          />
        )
      })}
    </div>
  )
}
