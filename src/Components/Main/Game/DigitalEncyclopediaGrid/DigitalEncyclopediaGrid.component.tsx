import { Button } from '../../../../DesignSystem/Button'
import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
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
    <GameDataTable
      items={speciesList}
      getKey={(species) => species.id}
      columns={3}
      gap={12}
      className="digital-encyclopedia-screen-grid"
      renderItem={(species) => (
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
      )}
    />
  )
}
