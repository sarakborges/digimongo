import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
import { GameDataTableEntry } from '../../../../DesignSystem/GameDataTableEntry'
import type { DigitalEncyclopediaGridProps } from './DigitalEncyclopediaGrid.type'
import { DigimonArtwork } from '../DigimonArtwork'
import { GameScreenScrollArea } from '../GameScreenScrollArea'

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
          <GameDataTableEntry
            visual={
              <DigimonArtwork
                src={species.image}
                alt=""
                loading="lazy"
                draggable={false}
              />
            }
            title={species.name}
            meta={species.stage}
            ariaLabel={species.name}
            onClick={() => onSelectSpecies(species.id)}
          />
        )}
      />
    </GameScreenScrollArea>
  )
}
