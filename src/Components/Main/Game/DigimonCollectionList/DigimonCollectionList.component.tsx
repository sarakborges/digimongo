import { getDigimonCp, getDigimonDisplayName } from '@/Helpers/Digimon'
import { getTextLocale, getTexts } from '@/Helpers/Language'
import { getDigimonCollectionSortGroupLabel } from '@/Helpers/Systems/Collection'

import type { DigimonCollectionListProps } from '@/Components/Main/Game/DigimonCollectionList/DigimonCollectionList.type'
import { DigimonList } from '@/Components/Main/Game/DigimonList'

export function DigimonCollectionList({
  digimons,
  speciesById,
  sortMethod,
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
      ariaLabel,
      group: getDigimonCollectionSortGroupLabel(
        digimon,
        species,
        sortMethod,
        getTextLocale()
      )
    }
  })

  return <DigimonList items={items} fill onSelect={onSelect} />
}
