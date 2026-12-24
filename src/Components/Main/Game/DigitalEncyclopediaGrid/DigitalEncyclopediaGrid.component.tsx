import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
import { DigimonCatalogEntry } from '../DigimonCatalogEntry'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import type { DigitalEncyclopediaGridProps } from './DigitalEncyclopediaGrid.type'

import './DigitalEncyclopediaGrid.style.css'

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
          <DigimonCatalogEntry
            layout="grid"
            artworkSrc={species.image}
            name={species.name}
            metadata={species.stage}
            ariaLabel={species.name}
            onSelect={() => onSelectSpecies(species.id)}
          />
        )}
      />
    </GameScreenScrollArea>
  )
}
