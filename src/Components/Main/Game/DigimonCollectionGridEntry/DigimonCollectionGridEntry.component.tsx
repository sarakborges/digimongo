import { getDigimonCp, getDigimonDisplayName } from '@/Helpers/Digimon'
import { getTexts } from '@/Helpers/Language'

import { GameDataTableEntry } from '@/DesignSystem/GameDataTableEntry'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import '@/Components/Main/Game/DigimonCollectionGridEntry/DigimonCollectionGridEntry.style.css'
import type { DigimonCollectionGridEntryProps } from '@/Components/Main/Game/DigimonCollectionGridEntry/DigimonCollectionGridEntry.type'

export function DigimonCollectionGridEntry({
  digimon,
  species,
  onSelect
}: DigimonCollectionGridEntryProps) {
  const cp = getDigimonCp(species, digimon)
  const displayName = getDigimonDisplayName(digimon, species)

  return (
    <GameDataTableEntry
      visual={
        <DigimonArtwork
          className="digimon-collection-grid-entry-artwork"
          src={species?.image}
          alt=""
          loading="lazy"
          draggable={false}
        />
      }
      title={displayName}
      meta={`${getTexts('DIGIMON_CP_LABEL')} ${cp ?? '—'}`}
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
      metaPosition="before-artwork"
      artworkEffect="glow"
      onClick={() => onSelect(digimon)}
    />
  )
}
