import { Button } from '../../../../DesignSystem/Button'
import type { DigimonSpecies } from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'

import './DigitalEncyclopediaEntry.style.css'

type DigitalEncyclopediaEntryProps = {
  species: DigimonSpecies
  index: number
  onSelect: (speciesId: string) => void
}

export function DigitalEncyclopediaEntry({
  species,
  index,
  onSelect
}: DigitalEncyclopediaEntryProps) {
  return (
    <Button
      className="digital-encyclopedia-screen-entry"
      type="button"
      onClick={() => onSelect(species.id)}
    >
      <span className="digital-encyclopedia-screen-entry-number">
        {String(index + 1).padStart(3, '0')}
      </span>
      <span className="digital-encyclopedia-screen-entry-artwork">
        <DigimonArtwork
          src={species.image}
          alt=""
          loading="lazy"
          draggable={false}
        />
      </span>
      <span className="digital-encyclopedia-screen-entry-copy">
        <strong>{species.name}</strong>
        <span>{species.stage}</span>
      </span>
      <span className="digital-encyclopedia-screen-entry-arrow">›</span>
    </Button>
  )
}
