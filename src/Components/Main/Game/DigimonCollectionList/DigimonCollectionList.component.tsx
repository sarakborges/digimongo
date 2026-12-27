import { DigimonList } from '@/Components/Main/Game/DigimonList'
import type { DigimonCollectionListProps } from '@/Components/Main/Game/DigimonCollectionList/DigimonCollectionList.type'

import {
  getDigimonCp,
  getDigimonDisplayName
} from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

export function DigimonCollectionList({
  digimons,
  speciesById,
  onSelect
}: DigimonCollectionListProps) {
  const items = digimons.map((digimon) => {
    const species = speciesById[digimon.speciesId]
    const cp = getDigimonCp(species, digimon)
    const name = getDigimonDisplayName(digimon, species)
    const ariaLabel =
      cp === null
        ? getTexts('GAME_COLLECTION_ENTRY_CP_UNAVAILABLE_LABEL', {
            '{{NAME}}': name
          })
        : getTexts('GAME_COLLECTION_ENTRY_CP_LABEL', {
            '{{NAME}}': name,
            '{{CP}}': String(cp)
          })

    return {
      key: digimon.id,
      value: digimon,
      image: species?.image,
      name,
      description: `${getTexts('DIGIMON_CP_LABEL')} ${cp ?? '—'}`,
      ariaLabel
    }
  })

  return <DigimonList items={items} fill onSelect={onSelect} />
}
