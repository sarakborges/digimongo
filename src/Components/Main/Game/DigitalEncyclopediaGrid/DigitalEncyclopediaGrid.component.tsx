import { GameDataTable } from '@/DesignSystem/GameDataTable'
import { GameDataTableEntry } from '@/DesignSystem/GameDataTableEntry'
import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import type { DigitalEncyclopediaGridProps } from '@/Components/Main/Game/DigitalEncyclopediaGrid/DigitalEncyclopediaGrid.type'

import '@/Components/Main/Game/DigitalEncyclopediaGrid/DigitalEncyclopediaGrid.style.css'

export function DigitalEncyclopediaGrid({
  speciesList,
  onSelectSpecies
}: DigitalEncyclopediaGridProps) {
  return (
    <GameScreenScrollArea>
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
