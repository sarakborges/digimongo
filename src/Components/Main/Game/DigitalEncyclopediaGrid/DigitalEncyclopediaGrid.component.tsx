import { getTextLocale } from '@/Helpers/Language'
import { getDigitalEncyclopediaSortGroupLabel } from '@/Helpers/Systems/Encyclopedia'
import { groupSortedItems } from '@/Helpers/Systems/Sorting'

import { GameDataTable } from '@/DesignSystem/GameDataTable'
import { GameDataTableEntry } from '@/DesignSystem/GameDataTableEntry'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import { GameListGroup } from '@/Components/Main/Game/GameListGroup'
import '@/Components/Main/Game/DigitalEncyclopediaGrid/DigitalEncyclopediaGrid.style.css'
import type { DigitalEncyclopediaGridProps } from '@/Components/Main/Game/DigitalEncyclopediaGrid/DigitalEncyclopediaGrid.type'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'

export function DigitalEncyclopediaGrid({
  speciesList,
  sortMethod,
  onSelectSpecies
}: DigitalEncyclopediaGridProps) {
  const groups = groupSortedItems(speciesList, (species) =>
    getDigitalEncyclopediaSortGroupLabel(
      species,
      sortMethod,
      getTextLocale()
    )
  )

  return (
    <GameScreenScrollArea>
      {groups.map(({ label, items }) => (
        <GameListGroup key={label} label={label}>
          <GameDataTable
            items={items}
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
        </GameListGroup>
      ))}
    </GameScreenScrollArea>
  )
}
