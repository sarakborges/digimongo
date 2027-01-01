import { DataGrid } from '@/DesignSystem/DataGrid'
import { DataGridEntry } from '@/DesignSystem/DataGridEntry'
import { ListItem } from '@/DesignSystem/ListItem'

import '@/Components/organisms/DataView/DataView.Style.css'
import type { DataViewProps } from '@/Components/organisms/DataView/DataView.Type'
import { GroupedList } from '@/Components/molecules/GroupedList'

export function DataView<Item extends { id: string | number }>({
  groups,
  displayFormat,
  getPresentation,
  onSelect
}: DataViewProps<Item>) {
  return (
    <div
      className="data-view"
      data-format={displayFormat}
      role={displayFormat === 'list' ? 'list' : undefined}
    >
      <GroupedList
        groups={groups}
        renderItems={(groupItems) =>
          displayFormat === 'table' ? (
            <DataGrid
              items={groupItems}
              getKey={(item) => item.id}
              renderItem={(item) => {
                const presentation = getPresentation(item)

                return (
                  <DataGridEntry
                    visual={presentation.visual}
                    title={presentation.title}
                    meta={presentation.meta}
                    onClick={onSelect ? () => onSelect(item) : undefined}
                  />
                )
              }}
            />
          ) : (
            groupItems.map((item) => {
              const presentation = getPresentation(item)

              return (
                <ListItem
                  key={item.id}
                  leading={presentation.visual}
                  content={
                    <>
                      <strong data-slot="title">{presentation.title}</strong>
                      {presentation.meta != null && (
                        <span data-slot="description">{presentation.meta}</span>
                      )}
                    </>
                  }
                  trailing={
                    onSelect ? (
                      <span
                        className="data-view-entry-arrow"
                        aria-hidden="true"
                      >
                        ›
                      </span>
                    ) : null
                  }
                  onClick={onSelect ? () => onSelect(item) : undefined}
                />
              )
            })
          )
        }
      />
    </div>
  )
}
