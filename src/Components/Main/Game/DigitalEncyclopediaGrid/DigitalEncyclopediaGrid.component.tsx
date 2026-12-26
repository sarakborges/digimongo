import { GameDataTable } from '../../../../DesignSystem/GameDataTable'
import { GameDataTableEntry } from '../../../../DesignSystem/GameDataTableEntry'
import { DigimonArtwork } from '../DigimonArtwork'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import type { DigitalEncyclopediaGridProps } from './DigitalEncyclopediaGrid.type'

import './DigitalEncyclopediaGrid.style.css'

export function DigitalEncyclopediaGrid({
  speciesList,
  onSelectSpecies
}: DigitalEncyclopediaGridProps) {
  return (
    <GameScreenScrollArea gutter="wide" contentSpacing="screen">
      <GameDataTable
        items={speciesList}
        getKey={(species) => species.id}
        renderItem={(species) => (
          <GameDataTableEntry
            visual={
              <DigimonArtwork
                className="digital-encyclopedia-grid-artwork"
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
