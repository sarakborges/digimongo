import { Button } from '../../../../DesignSystem/Button'
import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
import type { DigimonSpecies } from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'
import { GameScreenScrollArea } from '../GameScreenScrollArea'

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
    <GameScreenScrollArea
      className="digital-encyclopedia-screen-grid"
      gutter="wide"
    >
      <GameDataTable
        items={speciesList}
        getKey={(species) => species.id}
        renderItem={(species) => (
          <Button
            type="button"
            variant="ghost"
            className="game-data-table-entry"
            aria-label={species.name}
            onClick={() => onSelectSpecies(species.id)}
          >
            <span className="game-data-table-entry-visual">
              <DigimonArtwork
                src={species.image}
                alt=""
                loading="lazy"
                draggable={false}
              />
            </span>
            <span className="game-data-table-entry-copy">
              <strong className="game-data-table-entry-title">
                {species.name}
              </strong>
              <span className="game-data-table-entry-meta">
                {species.stage}
              </span>
            </span>
          </Button>
        )}
      />
    </GameScreenScrollArea>
  )
}
