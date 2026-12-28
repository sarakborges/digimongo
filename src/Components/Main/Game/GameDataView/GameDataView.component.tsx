import { groupSortedItems } from '@/Helpers/Systems/Sorting'

import { GameDataTable } from '@/DesignSystem/GameDataTable'
import { GameDataTableEntry } from '@/DesignSystem/GameDataTableEntry'
import { GameListItem } from '@/DesignSystem/GameListItem'

import '@/Components/Main/Game/GameDataView/GameDataView.style.css'
import type { GameDataViewProps } from '@/Components/Main/Game/GameDataView/GameDataView.type'
import { GameListGroups } from '@/Components/Main/Game/GameListGroups'

export function GameDataView<Item>({
  items,
  displayFormat,
  getGroupLabel,
  getKey,
  getPresentation,
  onSelect,
  fill = false
}: GameDataViewProps<Item>) {
  const groups = groupSortedItems(items, getGroupLabel)

  return (
    <div
      className="game-data-view"
      data-format={displayFormat}
      data-fill={fill ? 'true' : undefined}
      role={displayFormat === 'list' ? 'list' : undefined}
    >
      <GameListGroups
        groups={groups}
        renderItems={(groupItems) =>
          displayFormat === 'table' ? (
            <GameDataTable
              items={groupItems}
              getKey={getKey}
              renderItem={(item) => {
                const presentation = getPresentation(item)

                return (
                  <GameDataTableEntry
                    visual={presentation.visual}
                    title={presentation.title}
                    meta={presentation.meta}
                    ariaLabel={presentation.ariaLabel}
                    metaPosition={presentation.metaPosition}
                    artworkEffect={presentation.artworkEffect}
                    onClick={() => onSelect(item)}
                  />
                )
              }}
            />
          ) : (
            groupItems.map((item) => {
              const presentation = getPresentation(item)

              return (
                <GameListItem
                  key={getKey(item)}
                  leading={presentation.visual}
                  title={presentation.title}
                  description={presentation.description ?? presentation.meta}
                  trailing={
                    <span
                      className="game-data-view-entry-arrow"
                      aria-hidden="true"
                    >
                      ›
                    </span>
                  }
                  ariaLabel={presentation.ariaLabel}
                  onClick={() => onSelect(item)}
                />
              )
            })
          )
        }
      />
    </div>
  )
}
