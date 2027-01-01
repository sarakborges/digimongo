import { DataGrid } from '@/DesignSystem/DataGrid/Index'
import { DataGridEntry } from '@/DesignSystem/DataGridEntry/Index'
import { ListItem } from '@/DesignSystem/ListItem/Index'

import '@/Components/organisms/DataView/DataView.Style.css'
import type { DataViewProps } from '@/Components/organisms/DataView/DataView.Type'
import { CollapsibleListGroup } from '@/Components/molecules/CollapsibleListGroup/Index'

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
      {groups.map(({ label, items }) => (
        <CollapsibleListGroup key={label} label={label || undefined}>
          {displayFormat === 'table' ? (
            <DataGrid
              items={items}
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
            items.map((item) => {
              const presentation = getPresentation(item)
              const description =
                presentation.description === undefined
                  ? presentation.meta
                  : presentation.description
              const trailing =
                presentation.trailing !== undefined
                  ? presentation.trailing
                  : onSelect ? (
                      <span
                        className="data-view-entry-arrow"
                        aria-hidden="true"
                      >
                        ›
                      </span>
                    ) : null

              return (
                <ListItem
                  key={item.id}
                  leading={
                    <span data-leading-size={presentation.leadingSize}>
                      {presentation.visual}
                    </span>
                  }
                  content={
                    <>
                      <strong data-slot="title">{presentation.title}</strong>
                      {description != null && (
                        <span data-slot="description">{description}</span>
                      )}
                    </>
                  }
                  trailing={trailing}
                  onClick={onSelect ? () => onSelect(item) : undefined}
                />
              )
            })
          )}
        </CollapsibleListGroup>
      ))}
    </div>
  )
}
