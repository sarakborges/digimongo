import type { CapturedDigimon, DigimonSpecies } from '../../../../Types'
import {
  getDigimonCp,
  getDigimonDisplayName
} from '../../../../Helpers/Digimon'
import { getTexts } from '../../../../Helpers/Language'
import { DigimonListEntry } from '../DigimonListEntry'
import type { DigimonCollectionListProps } from './DigimonCollectionList.type'

import './DigimonCollectionList.style.css'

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
          <DigimonListEntry
            key={digimon.id}
            image={species?.image}
            name={displayName}
            description={`${getTexts('DIGIMON_CP_LABEL')} ${cp ?? '—'}`}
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
          />
        )
      })}
    </div>
  )
}
