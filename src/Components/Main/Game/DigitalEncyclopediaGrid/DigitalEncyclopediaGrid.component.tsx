import { Button } from '../../../../DesignSystem/Button'
import type { DigimonSpecies } from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'

import './DigitalEncyclopediaGrid.style.css'

type DigitalEncyclopediaGridProps = {
  speciesList: DigimonSpecies[]
  onSelectSpecies: (speciesId: string) => void
}

export function DigitalEncyclopediaGrid({
  speciesList,
  onSelectSpecies
}: DigitalEncyclopediaGridProps) {
  return (
    <div className="digital-encyclopedia-screen-grid" role="list">
      {speciesList.map((species) => (
        <div
          className="digital-encyclopedia-screen-grid-item"
          role="listitem"
          key={species.id}
        >
          <Button
            type="button"
            variant="ghost"
            className="digital-encyclopedia-screen-grid-entry"
            aria-label={species.name}
            onClick={() => onSelectSpecies(species.id)}
          >
            <span className="digital-encyclopedia-screen-grid-artwork">
              <DigimonArtwork
                src={species.image}
                alt=""
                loading="lazy"
                draggable={false}
              />
            </span>
            <strong>{species.name}</strong>
            <span>{species.stage}</span>
          </Button>
        </div>
      ))}
    </div>
  )
}
