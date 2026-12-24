import type { DigimonSpecies } from '../../../../Types'
import { DigimonCatalogEntry } from '../DigimonCatalogEntry'
import type { DigitalEncyclopediaEntryProps } from './DigitalEncyclopediaEntry.type'

export function DigitalEncyclopediaEntry({
  species,
  onSelect
}: DigitalEncyclopediaEntryProps) {
  return (
    <DigimonCatalogEntry
      layout="list"
      artworkSrc={species.image}
      name={species.name}
      metadata={species.stage}
      ariaLabel={species.name}
      onSelect={() => onSelect(species.id)}
    />
  )
}
