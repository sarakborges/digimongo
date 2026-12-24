import type { DigitalEncyclopediaEntryProps } from './DigitalEncyclopediaEntry.type'
import { DigimonListEntry } from '../DigimonListEntry'

export function DigitalEncyclopediaEntry({
  species,
  onSelect
}: DigitalEncyclopediaEntryProps) {
  return (
    <DigimonListEntry
      image={species.image}
      name={species.name}
      description={species.stage}
      ariaLabel={species.name}
      onClick={() => onSelect(species.id)}
    />
  )
}
