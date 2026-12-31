import { FaList, FaTableCells } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import '@/Components/molecules/ListViewControls/ListViewControls.style.css'
import type { ListViewControlsProps } from '@/Components/molecules/ListViewControls/ListViewControls.type'

export function ListViewControls({
  format,
  onFormatChange,
  children
}: ListViewControlsProps) {
  const viewButtonLabel = getTexts('GAME_COLLECTION_VIEW_BUTTON_LABEL', {
    '{{FORMAT}}': getTexts(
      format === 'table'
        ? 'GAME_COLLECTION_VIEW_LIST'
        : 'GAME_COLLECTION_VIEW_TABLE'
    )
  })

  return (
    <>
      <div className="list-view-control">
        <Button
          type="button"
          size="control"
          aria-label={viewButtonLabel}
          title={viewButtonLabel}
          onClick={() => onFormatChange(format === 'table' ? 'list' : 'table')}
        >
          {format === 'table' ? (
            <FaList aria-hidden="true" />
          ) : (
            <FaTableCells aria-hidden="true" />
          )}
        </Button>
      </div>
      {children}
    </>
  )
}
